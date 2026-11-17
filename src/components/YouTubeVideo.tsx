import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export type YouTubeVideoProps = {
  videoId: string;
  title: string;
  credits?: ReactNode;
  transcript?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

type OpenSection = "credits" | "transcript" | null;

export function YouTubeVideo({
  videoId,
  title,
  credits,
  transcript,
  className,
  style,
}: YouTubeVideoProps) {
  const [open, setOpen] = useState<OpenSection>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  // Safari fallback: <dialog closedby="any"> is not yet implemented in WebKit.
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const handler = (event: MouseEvent) => {
      if (event.target !== dlg) return;
      const rect = dlg.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dlg.close();
    };
    dlg.addEventListener("click", handler);
    return () => dlg.removeEventListener("click", handler);
  }, []);

  const dialogTitle = open === "credits" ? "Credits" : "Transcript";
  const dialogBody = open === "credits" ? credits : transcript;

  return (
    <figure className={className} style={{ margin: "1.5em 0", ...style }}>
      <div
        data-no-print
        style={{
          position: "relative",
          paddingBottom: "56.25%",
          height: 0,
          overflow: "hidden",
          borderRadius: 8,
          background: "#000",
        }}
      >
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </div>
      <figcaption
        style={{
          marginBlockStart: "0.75em",
          display: "flex",
          gap: "0.75em",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <strong>{title}</strong>
        <a className="yt-print-link" href={`https://youtu.be/${videoId}`}>
          Video: youtu.be/{videoId}
        </a>
        {credits && (
          <button
            type="button"
            onClick={() => setOpen("credits")}
            data-no-print
            style={buttonStyle}
          >
            Credits
          </button>
        )}
        {transcript && (
          <button
            type="button"
            onClick={() => setOpen("transcript")}
            data-no-print
            style={buttonStyle}
          >
            Transcript
          </button>
        )}
      </figcaption>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="yt-dialog-title"
        onClose={() => setOpen(null)}
        style={{
          padding: 0,
          border: "none",
          borderRadius: 12,
          inlineSize: "min(720px, 95vw)",
          maxBlockSize: "90vh",
        }}
      >
        <div style={{ position: "relative", padding: "1.5rem", textAlign: "left" }}>
          <form method="dialog" style={{ margin: 0 }}>
            <button
              type="submit"
              aria-label="Close"
              style={{
                position: "absolute",
                top: "0.5rem",
                right: "0.5rem",
                width: "2rem",
                height: "2rem",
                padding: 0,
                borderRadius: "50%",
                border: "1px solid #ccc",
                background: "white",
                cursor: "pointer",
                fontSize: "1.2rem",
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </form>
          <h2 id="yt-dialog-title" style={{ marginTop: 0 }}>
            {title} — {dialogTitle}
          </h2>
          <div style={{ maxBlockSize: "70vh", overflowY: "auto" }}>
            {dialogBody}
          </div>
        </div>
      </dialog>
    </figure>
  );
}

const buttonStyle: CSSProperties = {
  padding: "0.35em 0.9em",
  border: "1px solid #ccc",
  background: "white",
  borderRadius: 6,
  cursor: "pointer",
  font: "inherit",
};
