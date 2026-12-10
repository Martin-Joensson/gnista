import React from "react";
import {
  CourseInspirationPrompt,
  type IntermingledItem,
} from "../components/PromptBuilder";
import { generateCoursesAndInspiration } from "../services/geminiService";

export const Home = () => {
const fetchFromLLM = async (prompt: string): Promise<IntermingledItem[]> => {
  return generateCoursesAndInspiration(
    prompt,
    "Skandinavisk stengodskeramik och glasyrtekniker",
  );
};

  return (
    <CourseInspirationPrompt
      topic="Keramik och drejning"
      sources="Folkuniversitetet, Studieförbundet Vuxenskolan, Pinterest, Design Milk"
      count="10"
      specificQuery="Skandinavisk stengodskeramik och glasyrtekniker"
      onExecutePrompt={fetchFromLLM}
    />
  );
};
