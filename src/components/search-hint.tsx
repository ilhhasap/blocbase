import { useEffect, useState } from "react";

// Every phrase has to find something: they are names of published blocks.
const HINTS = ["pricing card", "login form", "bar chart", "voice button", "navbar", "calendar", "toast", "hero"];

/** The search field's changing placeholder. A component of its own, so only it re-renders on each change. */
export function SearchHint() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((now) => (now + 1) % HINTS.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="find-hint" aria-hidden="true">
      {/* The key restarts the reveal for each phrase. */}
      <span key={index}>{`Try '${HINTS[index]}'`}</span>
    </span>
  );
}
