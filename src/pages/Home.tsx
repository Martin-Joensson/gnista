import mockPage from "../../data/mock-webpage.html?raw";
import TestStructuredOutput from "../components/TestStructuredOutput";
import { courseSchema, toJson } from "../services/genai";
import { preprocessHtml } from "../utils/preprocess-html";

export const Home = () => {
  const arr = preprocessHtml(mockPage);
  const text = arr.join("\n");
  const schema = courseSchema;

  const promptLlm = async () => {
    const json = await toJson(text, schema);
    console.log(json);
  };

  return (
    <div className="flex flex-col gap-8 m-8">
      <h1 className="font-heading-2 text-3xl">Home</h1>
      <p>
        Demo creation of structured output from{" "}
        <a
          href="https://www.folkuniversitetet.se/kurser-utbildningar/konsthantverk/konsthantverk/luffarslojd/norrkoping/107788/"
          target="_blank"
          className="link text-pop"
        >
          Source webpage
        </a>
        . Result of preprocessing step can be seen{" "}
        <a href="#preprocessed" className="link text-pop">
          below
        </a>
        .
      </p>
      <section className="flex flex-col gap-4">
        <h2 className="font-heading-2 text-2xl">Gemini Structured Output</h2>
        <p>
          Click prompt to generate structured JSON output using gemini. The
          output is sent to console log.
        </p>
        <TestStructuredOutput onClick={promptLlm} />
      </section>
      <section id="preprocessed" className="flex flex-col gap-4">
        <h2 className="font-heading-2 text-2xl">Preprocessed</h2>
        {arr.map((el, index) => (
          <p key={index}>{el}</p>
        ))}
      </section>
    </div>
  );
};
