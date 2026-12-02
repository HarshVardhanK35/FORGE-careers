// The message under a form when the save failed. It is announced at once by a screen reader, and shows nothing when there is no message.
export default function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-sm text-bad">
      {message}
    </p>
  );
}
