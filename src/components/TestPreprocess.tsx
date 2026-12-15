import mockPage from "../../data/mock-webpage.html?raw";
import { preprocessHtml } from "../utils/preprocess-html";

export default function TestPreprocess() {
  const contentArray = preprocessHtml(mockPage);

  return (
    <div>
      {contentArray.map((el, index) => (
        <p key={index}>
          <code>{el}</code>
        </p>
      ))}
    </div>
  );
}
