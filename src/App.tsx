import { useEffect, useRef } from "react";
import { Sidebar } from "./components/Sidebar";
import { ReadingBar } from "./components/ReadingBar";
import { PracticeProvider } from "./components/PracticeContext";
import { SymbolDialogProvider } from "./components/SymbolDialogContext";
import { asset } from "./lib/asset";
import { AUTHORING } from "./lib/devMode";
import { setupHeadingAnchors } from "./lib/headingAnchors";
import { setupImageCopy } from "./lib/imageCopy";
import { useCurrentHeading } from "./lib/currentHeading";
import { setupTocDrawer } from "./lib/tocDrawer";
import { Ch1Introduction } from "./chapters/Ch1Introduction";
import { Ch2Viewpoints } from "./chapters/Ch2Viewpoints";
import { Ch3Hands } from "./chapters/Ch3Hands";
import { Ch4Contact } from "./chapters/Ch4Contact";
import { Ch5FingerMovement } from "./chapters/Ch5FingerMovement";
import { Ch6StraightMovement } from "./chapters/Ch6StraightMovement";
import { Ch7CurvedMovement } from "./chapters/Ch7CurvedMovement";
import { Ch8AxialMovement } from "./chapters/Ch8AxialMovement";
import { Ch9CircularMovement } from "./chapters/Ch9CircularMovement";
import { Ch10Face } from "./chapters/Ch10Face";
import { Ch11Head } from "./chapters/Ch11Head";
import { Ch12Body } from "./chapters/Ch12Body";
import { Ch13Dynamics } from "./chapters/Ch13Dynamics";
import { Ch14Punctuation } from "./chapters/Ch14Punctuation";
import { Ch15WritingSigns } from "./chapters/Ch15WritingSigns";
import { Ch16Practice } from "./chapters/Ch16Practice";
import { Ch17Handwriting } from "./chapters/Ch17Handwriting";

export function App() {
  const pageRef = useRef<HTMLElement>(null);
  const here = useCurrentHeading();

  useEffect(() => {
    if (!pageRef.current) return;
    setupHeadingAnchors(pageRef.current);
    // Section ids only exist from here on, so the browser could not follow a
    // deep link on load. Skip when it has already restored a scroll position.
    if (location.hash.length > 1 && scrollY === 0) {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    }
  }, []);

  useEffect(() => setupTocDrawer(), []);

  useEffect(() => {
    if (!AUTHORING) return;
    return setupImageCopy();
  }, []);

  return (
    <PracticeProvider>
      <SymbolDialogProvider>
        <a className="skip-link" href="#chapter-1" data-no-print>
          Skip to content
        </a>
        <Sidebar currentId={here.chapter?.id} />
        <main className="page" ref={pageRef}>
          <ReadingBar here={here} />
          <section className="chapter">
            <Ch1Introduction />
          </section>
          <section className="chapter">
            <Ch2Viewpoints />
          </section>
          <section className="chapter">
            <Ch3Hands />
          </section>
          <section className="chapter">
            <Ch4Contact />
          </section>
          <section className="chapter">
            <Ch5FingerMovement />
          </section>
          <section className="chapter">
            <Ch6StraightMovement />
          </section>
          <section className="chapter">
            <Ch7CurvedMovement />
          </section>
          <section className="chapter">
            <Ch8AxialMovement />
          </section>
          <section className="chapter">
            <Ch9CircularMovement />
          </section>
          <section className="chapter">
            <Ch10Face />
          </section>
          <section className="chapter">
            <Ch11Head />
          </section>
          <section className="chapter">
            <Ch12Body />
          </section>
          <section className="chapter">
            <Ch13Dynamics />
          </section>
          <section className="chapter">
            <Ch14Punctuation />
          </section>
          <section className="chapter">
            <Ch15WritingSigns />
          </section>
          <section className="chapter">
            <Ch16Practice />
          </section>
          <section className="chapter">
            <Ch17Handwriting />
          </section>
        </main>
        {AUTHORING && (
          <aside className="pdf-debug" data-no-print aria-label="Source PDF (for debugging)">
            <iframe
              src={`${asset("/pdfjs/web/viewer.html")}?file=${asset("/sw0116-Lessons-SignWriting.pdf")}`}
              title="Source PDF"
            />
          </aside>
        )}
      </SymbolDialogProvider>
    </PracticeProvider>
  );
}
