"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

/** Fallback UI for unexpected runtime errors in the page content (the chat panel stays usable). */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="rounded-2xl border border-neutral-300 bg-card p-8 text-center shadow-sm">
      <p className="text-lg font-semibold text-black">Something went wrong loading this section.</p>
      <p className="mt-1 text-sm text-neutral-900">Please try again, or use the AI Assistant in the meantime.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 inline-flex h-11 items-center rounded-xl bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-black"
      >
        Try again
      </button>
    </div>
  );
}
