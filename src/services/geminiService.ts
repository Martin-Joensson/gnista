import { GoogleGenAI } from "@google/genai";
import type { IntermingledItem } from "../components/PromptBuilder";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const tavilyApiKey = import.meta.env.VITE_TAVILY_API_KEY;
const primaryModel = import.meta.env.VITE_GEMINI_MODEL || "gemini-4-hydrogen";
const fallbackModel =
  import.meta.env.VITE_GEMINI_FALLBACK_MODEL || "gemini-3.5-flash";

const ai = new GoogleGenAI({ apiKey });

interface SearchResultItem {
  title: string;
  url: string;
  content?: string;
}

function isTransientError(err: unknown): boolean {
  const message = err instanceof Error ? err.message : String(err);
  const status =
    typeof err === "object" && err !== null && "status" in err
      ? String((err as { status?: unknown }).status)
      : "";
  const code =
    typeof err === "object" && err !== null && "code" in err
      ? Number((err as { code?: unknown }).code)
      : 0;

  return (
    code === 503 ||
    code === 429 ||
    status === "UNAVAILABLE" ||
    status === "RESOURCE_EXHAUSTED" ||
    message.includes("503") ||
    message.includes("UNAVAILABLE") ||
    message.includes("high demand")
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateWithRetry(
  contents: string,
  model: string,
  maxRetries = 3,
): Promise<string> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          responseMimeType: "application/json",
        },
      });
      return response.text ?? "[]";
    } catch (err) {
      lastError = err;
      if (!isTransientError(err) || attempt === maxRetries) {
        throw err;
      }

      // Exponential backoff (1s, 2s, 4s...) + random jitter up to 400ms
      const backoffMs = Math.pow(2, attempt) * 1000 + Math.random() * 400;
      await sleep(backoffMs);
    }
  }

  throw lastError;
}

function extractJsonArray(rawText: string): string {
  const withoutFences = rawText
    .replace(/^```(?:json)?\s*/gim, "")
    .replace(/```\s*$/gim, "")
    .trim();

  const start = withoutFences.indexOf("[");
  const end = withoutFences.lastIndexOf("]");

  if (start !== -1 && end !== -1 && end >= start) {
    return withoutFences.slice(start, end + 1);
  }

  return withoutFences;
}

function sanitizeResults(
  items: IntermingledItem[],
  searchResults: SearchResultItem[],
  allowedImages: string[],
): IntermingledItem[] {
  const allowedUrls = new Set(searchResults.map((r) => r.url.trim()));
  const allowedImageSet = new Set(allowedImages.map((img) => img.trim()));

  return items.map((item) => ({
    ...item,
    source_url:
      item.source_url && allowedUrls.has(item.source_url.trim())
        ? item.source_url.trim()
        : null,
    image_url:
      item.image_url && allowedImageSet.has(item.image_url.trim())
        ? item.image_url.trim()
        : null,
  }));
}

export async function generateCoursesAndInspiration(
  prompt: string,
  searchQuery?: string,
): Promise<IntermingledItem[]> {
  if (!apiKey) {
    throw new Error("Missing VITE_GEMINI_API_KEY in your .env file.");
  }

  let searchResults: SearchResultItem[] = [];
  let searchImages: string[] = [];
  let finalPrompt = prompt;

  if (tavilyApiKey && searchQuery) {
    const searchRes = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: tavilyApiKey,
        query: searchQuery,
        max_results: 10,
        include_images: true,
      }),
    });
    const searchData = await searchRes.json();
    searchResults = searchData.results ?? [];
    searchImages = searchData.images ?? [];

    finalPrompt = `${prompt}\n\n### Hämtade källor:\n${JSON.stringify(
      {
        pages: searchResults,
        images: searchImages,
      },
      null,
      2,
    )}`;
  }

  let text: string;
  try {
    text = await generateWithRetry(finalPrompt, primaryModel, 3);
  } catch (err) {
    if (!isTransientError(err) || fallbackModel === primaryModel) {
      throw err;
    }
    text = await generateWithRetry(finalPrompt, fallbackModel, 2);
  }

  const jsonString = extractJsonArray(text);
  const parsed = JSON.parse(jsonString);

  if (!Array.isArray(parsed)) {
    throw new Error("Model response did not parse into a JSON array.");
  }

  const items = parsed as IntermingledItem[];
  return searchResults.length > 0
    ? sanitizeResults(items, searchResults, searchImages)
    : items;
}
