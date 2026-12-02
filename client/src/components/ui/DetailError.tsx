import { Link } from "react-router-dom";

import { isApiFailure } from "../../lib/api";

// What a detail page shows when the item could not be loaded: "not found" for a 404, a general message otherwise, and a way back.
// `subject` is what the page is about ("job", "resume version", "application"); `backLabel` is the text of the link.
export default function DetailError({ error, subject, backTo, backLabel }: { error: unknown; subject: string; backTo: string; backLabel: string }) {
  const notFound = isApiFailure(error) && error.status === 404;
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-sm text-bad">{notFound ? `This ${subject} was not found.` : `This ${subject} could not be loaded.`}</p>
      <Link to={backTo} className="text-sm text-accent hover:underline">
        {backLabel}
      </Link>
    </div>
  );
}
