// Text where a word between backticks, like `POST /assignments`, is shown as small highlighted code,
// and a phrase between double stars, like **The problem:**, is shown in bold.
export default function InlineText({ text }: { text: string }) {
  const bold = text.split(/\*\*([^*]+)\*\*/);

  return (
    <>
      {bold.map((piece, boldIndex) => {
        const parts = piece.split(/`([^`]+)`/);
        const content = parts.map((part, index) =>
          index % 2 === 1 ? (
            <code key={index} className="rounded bg-line/50 px-1 py-0.5 font-mono text-[0.9em]">
              {part}
            </code>
          ) : (
            part
          )
        );
        return boldIndex % 2 === 1 ? (
          <strong key={boldIndex} className="font-semibold text-fg">
            {content}
          </strong>
        ) : (
          <span key={boldIndex}>{content}</span>
        );
      })}
    </>
  );
}
