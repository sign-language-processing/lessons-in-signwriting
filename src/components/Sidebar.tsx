import { CHAPTERS } from "../chapters/registry";
import { GoogleTranslate } from "./GoogleTranslate";

export function Sidebar({ currentId }: { currentId?: string }) {
  return (
    <div className="toc-drawer" id="toc-drawer" data-no-print>
      <div className="toc-drawer__scroller">
        <nav className="toc-sidebar" aria-labelledby="toc-title">
          <div className="toc-sidebar__head">
            <h2 id="toc-title">Table of Contents</h2>
            <button type="button" id="toc-close" className="toc-close" aria-label="Close menu">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <ol className="toc">
            {CHAPTERS.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} aria-current={c.id === currentId ? "true" : undefined}>
                  {c.title}
                </a>
              </li>
            ))}
          </ol>
          <GoogleTranslate />
        </nav>
      </div>
    </div>
  );
}
