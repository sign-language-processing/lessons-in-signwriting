import { Fragment, useState, type CSSProperties } from "react";
import { asset } from "../lib/asset";
import { fillVariants, symbolToKey } from "../lib/handImage";
import { SgnwSymbol } from "./Sgnw";

type Shape = {
  name: string;
  symbol: string;
  slug: string;
};

const SHAPES: Shape[] = [
  { name: "Index Hand", symbol: "񀀁", slug: "index-hand" },
  { name: "Closed Fist", symbol: "񆄡", slug: "closed-fist" },
  { name: "D-Hand", symbol: "񀁡", slug: "d-hand" },
  { name: "Open Fist", symbol: "񂱁", slug: "open-fist" },
  { name: "5-Hand", symbol: "񁲁", slug: "five-hand" },
  { name: "Flat Hand", symbol: "񂇁", slug: "flat-hand" },
];

type Plane = "wall" | "floor";

const PLANE_LABEL: Record<Plane, string> = {
  wall: "Wall Plane",
  floor: "Floor Plane",
};

const PLANE_VIEW: Record<Plane, string> = { wall: "front", floor: "top" };
const FACINGS = ["palm", "side", "back"];

function ShapePanel({ shape, plane }: { shape: Shape; plane: Plane }) {
  const key = symbolToKey(shape.symbol);
  const variants = key ? fillVariants(key) : [];
  const planeVariants =
    plane === "wall" ? variants.slice(0, 3) : variants.slice(3, 6);
  const view = PLANE_VIEW[plane];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "1em 1.5em",
        alignItems: "center",
        justifyItems: "center",
      }}
    >
      {planeVariants.map((v, i) => (
        <Fragment key={v.key}>
          <SgnwSymbol symbol={v.swu} />
          <img
            src={asset(
              `/figures/ch3/ch3-${shape.slug}-${view}-view-${FACINGS[i]}-drawing.png`,
            )}
            alt={`Drawing of the ${shape.name} from the ${view} view, showing the ${FACINGS[i]} of the hand`}
            style={{ maxHeight: 180, width: "auto" }}
          />
        </Fragment>
      ))}
    </div>
  );
}

export function HandshapeExplorer() {
  const [shapeIdx, setShapeIdx] = useState(0);
  const [plane, setPlane] = useState<Plane>("wall");
  const shape = SHAPES[shapeIdx]!;

  return (
    <section
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: "1em",
        marginBlock: "1.5em",
      }}
    >
      <header
        data-no-print
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1em",
          justifyContent: "space-between",
          alignItems: "center",
          marginBlockEnd: "1em",
        }}
      >
        <div role="tablist" aria-label="Handshape" style={tabBarStyle}>
          {SHAPES.map((s, i) => (
            <button
              key={s.name}
              role="tab"
              type="button"
              aria-selected={i === shapeIdx}
              onClick={() => setShapeIdx(i)}
              style={tabStyle(i === shapeIdx)}
            >
              <sgnw-symbol
                symbol={s.symbol}
                style={{ fontSize: 22 }}
              ></sgnw-symbol>
              <span style={{ marginInlineStart: 6 }}>{s.name}</span>
            </button>
          ))}
        </div>
        <div role="tablist" aria-label="Plane" style={tabBarStyle}>
          {(["wall", "floor"] as Plane[]).map((p) => (
            <button
              key={p}
              role="tab"
              type="button"
              aria-selected={plane === p}
              onClick={() => setPlane(p)}
              style={tabStyle(plane === p)}
            >
              {PLANE_LABEL[p]}
            </button>
          ))}
        </div>
      </header>

      <div className="screen-only">
        <ShapePanel shape={shape} plane={plane} />
      </div>

      <div className="print-only">
        {SHAPES.map((s) =>
          (["wall", "floor"] as Plane[]).map((p) => (
            <div
              key={`${s.name}-${p}`}
              style={{ marginBlockEnd: "1.5em", breakInside: "avoid" }}
            >
              <h3 style={{ marginBlockEnd: "0.5em" }}>
                {s.name} — {PLANE_LABEL[p]}
              </h3>
              <ShapePanel shape={s} plane={p} />
            </div>
          )),
        )}
      </div>
    </section>
  );
}

const tabBarStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.25em",
};

function tabStyle(active: boolean): CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    padding: "0.4em 0.8em",
    border: active ? "2px solid #d33" : "1px solid #ccc",
    background: active ? "#fff5f5" : "white",
    cursor: "pointer",
    borderRadius: 6,
    font: "inherit",
  };
}
