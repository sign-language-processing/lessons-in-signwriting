import { Fragment } from "react";
import { asset } from "../lib/asset";
import { handImageForRotation, handshapeLabel } from "../lib/handImage";
import { SgnwSymbol } from "./Sgnw";

const BASE = asset("/textbook/heel-views");

export type HeelRow = {
  photo: string;
  /** Optional companion photo (e.g. the Top-View pose alongside the Wrist-View pose). */
  altPhoto?: string;
  /** Each symbol is either a `.png` filename under /textbook/heel-views or a live SWU character. */
  symbolL: string;
  symbolR: string;
};

function Sym({
  value,
  alt,
  rotationView = false,
}: {
  value: string;
  alt: string;
  /** Wrist-view symbols index their hover photo by rotation, not fill. */
  rotationView?: boolean;
}) {
  if (value.endsWith(".png")) {
    return <img className="heel-table__sym" src={`${BASE}/${value}`} alt={alt} />;
  }
  return (
    <span className="heel-table__sym">
      <SgnwSymbol
        symbol={value}
        size={72}
        handImage={rotationView ? handImageForRotation(value) : undefined}
      />
    </span>
  );
}

/**
 * A handshape that can be written two equivalent ways — the Heel of Hand
 * "Wrist View" or the traditional Top View. Laid out as a grid table so the
 * two column headings appear once instead of repeating per row, and every row
 * shares the same photo / Wrist-View / Top-View columns.
 */
export function HeelViewTable({ rows }: { rows: HeelRow[] }) {
  return (
    <div className="heel-table">
      <span className="heel-table__head" />
      <span className="heel-table__head">Heel of Hand · Wrist View</span>
      <span className="heel-table__head">Top View</span>
      {rows.map((r) => (
        <Fragment key={r.photo}>
          <div className="heel-table__photos">
            <img
              src={`${BASE}/${r.photo}`}
              alt={`Photo from behind a signer reaching forward, arm parallel with the floor: ${handshapeLabel(r.symbolR)}`}
            />
            {r.altPhoto ? (
              <img
                src={`${BASE}/${r.altPhoto}`}
                alt={`The same ${handshapeLabel(r.symbolR)} photographed from above`}
              />
            ) : null}
          </div>
          <Sym value={r.symbolL} alt="Heel of Hand Wrist View symbol" rotationView />
          <Sym value={r.symbolR} alt="Top View symbol" />
        </Fragment>
      ))}
    </div>
  );
}
