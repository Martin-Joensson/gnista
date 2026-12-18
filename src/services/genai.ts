import { GoogleGenAI } from "@google/genai";

export interface GenaiDataSchema {
  type: string;
  properties: { [key: string]: { type: string; items?: { type: string } } };
  required: string[];
}

export const courseSchema: GenaiDataSchema = {
  type: "object",
  properties: {
    title: { type: "string" },
    description: { type: "string" },
    instructor: { type: "string" },
    price: { type: "number" },
    hours: { type: "number" },
    dates: { type: "array", items: { type: "string" } },
    place: { type: "string" },
    imgUrls: { type: "array", items: { type: "string" } },
    tags: { type: "array", items: { type: "string" } },
  },
  required: ["title", "description"],
};

// Generate structured JSON from text input, according to schema.
// See "Quick start, Structured output": https://www.npmjs.com/package/@google/genai
export async function toJson(input: string, schema: GenaiDataSchema) {
  const model = "gemini-3.1-flash-lite";
  console.log(`Using ${model}`);
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

  const interaction = await ai.interactions.create({
    model: model,
    input: `Convert to json: ${input}.`,
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: schema,
    },
  });
  const json = JSON.parse(interaction.output_text!);
  const metadata = {
    input: input,
    usage: interaction.usage,
    model: interaction.model,
  };
  json.metadata = metadata;

  return json;
}

export async function getUrls(input: string, amount: number) {
  const model = "gemini-4-hydrogen";
  console.log(`Using ${model}, please be patient...`);
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

  const interaction = await ai.interactions.create({
    model: model,
    input: `${input} Return ${amount} urls.`,
    generation_config: { thinking_level: "low" },
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: {
        type: "object",
        properties: {
          urls: { type: "string" },
        },
      },
    },
  });
  const searchResults = JSON.parse(interaction.output_text!);
  const metadata = {
    date_created: Date(),
    input: input,
    usage: interaction.usage,
    model: interaction.model,
  };
  searchResults.metadata = metadata;
  return searchResults;
}
