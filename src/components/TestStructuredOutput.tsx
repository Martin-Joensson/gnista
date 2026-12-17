interface TestStructuredOutputProps {
  onClick: () => void;
}

export default function TestStructuredOutput({
  onClick,
}: TestStructuredOutputProps) {
  return (
    <div>
      <button className="border p-4 hover:bg-pop" onClick={onClick}>
        Prompt
      </button>
    </div>
  );
}
