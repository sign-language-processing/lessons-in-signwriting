import type { Here } from "../lib/currentHeading";

export function ReadingBar({ here }: { here: Here }) {
  return (
    <header className="reading-bar" data-no-print>
      <div className="reading-bar__inner">
        <button
          type="button"
          id="toc-open"
          className="reading-bar__menu"
          aria-label="Table of contents"
          aria-expanded="false"
          aria-controls="toc-drawer"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <p className="reading-bar__trail">
          {here.chapter ? (
            <a className="reading-bar__chapter" href={`#${here.chapter.id}`}>
              {here.chapter.text}
            </a>
          ) : (
            <span className="reading-bar__chapter">Lessons in SignWriting</span>
          )}
          {here.section && (
            <a className="reading-bar__section" href={`#${here.section.id}`}>
              {here.section.symbol && (
                <sgnw-symbol symbol={here.section.symbol} style={{ fontSize: 20 }}></sgnw-symbol>
              )}
              {here.section.text}
            </a>
          )}
        </p>
      </div>
    </header>
  );
}
