interface ButtonProps {
  onClick: () => void;
}

export default function Button({ onClick }: ButtonProps) {
  return (
    <div>
      <button className="border p-4 hover:bg-pop" onClick={onClick}>
        Prompt
      </button>
    </div>
  );
}
