import { useEffect, useState } from "react";

export type HeadingRef = { id: string; text: string; symbol?: string };
export type Here = { chapter: HeadingRef | null; section: HeadingRef | null };

const NOWHERE: Here = { chapter: null, section: null };

function same(a: HeadingRef | null, b: HeadingRef | null) {
  return a?.id === b?.id && a?.text === b?.text && a?.symbol === b?.symbol;
}

const SGNW = "sgnw-symbol, sgnw-sign, fsw-symbol, fsw-sign";

// The SignWriting elements keep their styling string and glyph layers as light
// DOM text, so a heading's textContent is not its title.
function titleOf(h: HTMLElement): string {
  const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
  let text = "";
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement?.closest(SGNW)) text += node.textContent ?? "";
  }
  return text.replace(/\s+/g, " ").trim();
}

function toRef(h: HTMLElement | null): HeadingRef | null {
  if (!h) return null;
  const symbol = h.querySelector("sgnw-symbol")?.getAttribute("symbol") ?? undefined;
  return { id: h.id, text: titleOf(h), symbol };
}

/**
 * The chapter the reader is in, and the last h2/h3 of it that has scrolled up
 * to the reading bar.
 */
export function useCurrentHeading(): Here {
  const [here, setHere] = useState<Here>(NOWHERE);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const bar = document.querySelector(".reading-bar");
      const line = (bar?.getBoundingClientRect().bottom ?? 0) + 40;
      let wrapper: HTMLElement | null = null;
      for (const c of document.querySelectorAll<HTMLElement>(".page > .chapter")) {
        if (c.getBoundingClientRect().top > line) break;
        wrapper = c;
      }
      const chapter = wrapper?.querySelector<HTMLElement>("[id^='chapter-']") ?? null;
      let section: HTMLElement | null = null;
      for (const h of wrapper?.querySelectorAll<HTMLElement>("h2, h3") ?? []) {
        // Headings inside closed dialogs have no box and would read as top: 0.
        if (h === chapter || !h.getClientRects().length) continue;
        if (h.getBoundingClientRect().top > line) break;
        section = h;
      }
      const next = { chapter: toRef(chapter), section: toRef(section) };
      setHere((prev) =>
        same(prev.chapter, next.chapter) && same(prev.section, next.section) ? prev : next,
      );
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    schedule();
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return here;
}
