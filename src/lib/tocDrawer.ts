const MOBILE = "(max-width: 900px)";

/**
 * On narrow screens the table of contents becomes a swipeable side drawer; on
 * wide screens the same element is the sticky sidebar. The drawer is a manual
 * popover (top layer) whose open/closed positions are two scroll-snap stops, so
 * the swipe gesture is the browser's own scrolling. An IntersectionObserver on
 * the sheet is the single source of truth for "fully closed".
 */
export function setupTocDrawer(): () => void {
  const drawer = document.getElementById("toc-drawer");
  const openBtn = document.getElementById("toc-open");
  const closeBtn = document.getElementById("toc-close");
  const scroller = drawer?.querySelector<HTMLElement>(".toc-drawer__scroller");
  const sheet = drawer?.querySelector<HTMLElement>(".toc-sidebar");
  const page = document.querySelector<HTMLElement>(".page");
  if (!drawer || !openBtn || !closeBtn || !scroller || !sheet || !page) return () => {};

  const mobile = matchMedia(MOBILE);
  const abort = new AbortController();
  const { signal } = abort;

  const isOpen = () => drawer.hasAttribute("aria-modal");

  const release = () => {
    page.inert = false;
    drawer.removeAttribute("aria-modal");
    openBtn.setAttribute("aria-expanded", "false");
  };

  const open = async () => {
    drawer.showPopover();
    page.inert = true;
    drawer.setAttribute("aria-modal", "true");
    closeBtn.focus({ preventScroll: true });
    // Start from the closed stop, then let two frames commit it: scrolling to
    // the open stop in the same frame gets dropped (with or without
    // scroll-initial-target), and the sheet would never slide in.
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    scroller.scrollTo({ left: 0, behavior: "auto" });
  };

  // Only scrolls; the observer hides the popover once the sheet has slid out.
  const close = () => {
    if (isOpen()) scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  };

  const onClosed = () => {
    if (!isOpen()) return;
    drawer.hidePopover();
    release();
    openBtn.focus({ preventScroll: true });
  };

  const visible = 1 / window.innerWidth;
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio < visible) onClosed();
      if (entry.intersectionRatio === 1) openBtn.setAttribute("aria-expanded", "true");
    },
    { root: drawer, threshold: [visible, 1] },
  );
  observer.observe(sheet);

  const sync = () => {
    if (mobile.matches) {
      drawer.setAttribute("popover", "manual");
      drawer.setAttribute("role", "dialog");
      drawer.setAttribute("aria-label", "Table of contents");
    } else {
      drawer.removeAttribute("popover");
      drawer.removeAttribute("role");
      drawer.removeAttribute("aria-label");
      release();
    }
  };
  sync();
  mobile.addEventListener("change", sync, { signal });

  openBtn.addEventListener("click", open, { signal });
  closeBtn.addEventListener("click", close, { signal });
  drawer.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!sheet.contains(target) || target.closest("a[href^='#']")) close();
    },
    { signal },
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") close();
    },
    { signal },
  );

  if (!CSS.supports("animation-timeline: scroll()")) {
    scroller.addEventListener(
      "scroll",
      () => {
        const ratio = 1 - scroller.scrollLeft / sheet.offsetWidth;
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      },
      { signal },
    );
  }

  return () => {
    abort.abort();
    observer.disconnect();
  };
}
