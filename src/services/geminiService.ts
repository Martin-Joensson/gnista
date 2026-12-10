import { GoogleGenAI } from "@google/genai";
import type { IntermingledItem } from "../components/PromptBuilder";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const tavilyApiKey = import.meta.env.VITE_TAVILY_API_KEY;
const ai = new GoogleGenAI({ apiKey });

interface SearchResultItem {
  title: string;
  url: string;
  content?: string;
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

function sanitizeSourceUrls(
  items: IntermingledItem[],
  searchResults: SearchResultItem[],
): IntermingledItem[] {
  const allowedUrls = new Set(searchResults.map((r) => r.url.trim()));

  return items.map((item) => ({
    ...item,
    source_url:
      item.source_url && allowedUrls.has(item.source_url.trim())
        ? item.source_url.trim()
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
  let finalPrompt = prompt;

  if (tavilyApiKey && searchQuery) {
    const searchRes = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: tavilyApiKey,
        query: searchQuery,
        max_results: 10,
      }),
    });
    const searchData = await searchRes.json();
    searchResults = searchData.results ?? [];
    finalPrompt = `${prompt}\n\n### Hämtade källor:\n${JSON.stringify(searchResults, null, 2)}`;
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: finalPrompt,
  });

  const text = response.text ?? "[]";
  const jsonString = extractJsonArray(text);
  const parsed = JSON.parse(jsonString);

  if (!Array.isArray(parsed)) {
    throw new Error("Model response did not parse into a JSON array.");
  }

  const items = parsed as IntermingledItem[];
  return searchResults.length > 0
    ? sanitizeSourceUrls(items, searchResults)
    : items;
}
