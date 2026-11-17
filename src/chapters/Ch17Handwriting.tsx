import type { ReactNode } from "react";
import { Figure } from "../components/Figure";
import { SgnwSymbol } from "../components/Sgnw";
import { asset } from "../lib/asset";
import samples from "../content/visse-samples.json";

const FIST_PALM = "񆄡";
// In SWU a symbol's six fills are 16 codepoints apart: palm, side, back, …
const fill = (symbol: string, n: number) =>
  String.fromCodePoint((symbol.codePointAt(0) ?? 0) + 16 * n);

function Pencil({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg
      className="handwriting-rule__pencil"
      viewBox="0 0 40 40"
      width="40"
      height="40"
      role="img"
      aria-label={label}
    >
      <rect x="8" y="8" width="24" height="24" />
      {children}
    </svg>
  );
}

const RULES = [
  {
    view: "Palm",
    printed: FIST_PALM,
    rule: "A white symbol stays an empty outline. Nothing to simplify.",
    pencil: <Pencil label="Handwritten fist, palm view: an empty square">{null}</Pencil>,
  },
  {
    view: "Side",
    printed: fill(FIST_PALM, 1),
    rule: "Instead of blackening half the symbol, draw one line down the middle.",
    pencil: (
      <Pencil label="Handwritten fist, side view: a square with a vertical line down the middle">
        <path d="M20 8V32" />
      </Pencil>
    ),
  },
  {
    view: "Back",
    printed: fill(FIST_PALM, 2),
    rule: "Instead of filling the symbol in, draw a diagonal across it, usually slanting toward the middle of the body. Two vertical lines are also used.",
    pencil: (
      <>
        <Pencil label="Handwritten fist, back view: a square with a diagonal line">
          <path d="M8 32L32 8" />
        </Pencil>
        <Pencil label="Handwritten fist, back view, alternative: a square with two vertical lines">
          <path d="M16 8V32M24 8V32" />
        </Pencil>
      </>
    ),
  },
];

const CLASSES = [
  { id: "HEAD", name: "Head", what: "the head circle, with the face part or mouth shape it shows" },
  { id: "HAND", name: "Hand", what: "a handshape, with its fill, rotation and mirroring" },
  { id: "DIAC", name: "Small marks", what: "contact stars, brushes, grasps and finger movements" },
  { id: "ARRO", name: "Arrowhead", what: "the tip of a movement arrow, which tells which hand moves" },
  { id: "STEM", name: "Stem", what: "the straight shaft of a movement arrow" },
  { id: "ARC", name: "Arc", what: "the curved shaft of a movement arrow" },
];

type Sample = (typeof samples)[number];

function Boxes({ sample }: { sample: Sample }) {
  return (
    <>
      {sample.graphemes.map((g, i) => {
        const [cx = 0, cy = 0, w = 0, h = 0] = g.box;
        return (
          <span
            key={i}
            className={`grapheme-box grapheme-box--${g.class}`}
            style={{
              left: `${(cx - w / 2) * 100}%`,
              top: `${(cy - h / 2) * 100}%`,
              width: `${w * 100}%`,
              height: `${h * 100}%`,
            }}
          >
            <span>{g.class}</span>
          </span>
        );
      })}
    </>
  );
}

function HandwrittenSample({ sample, boxes }: { sample: Sample; boxes?: boolean }) {
  return (
    <Figure
      src={sample.image}
      alt={`Handwritten SignWriting for the Spanish Sign Language sign glossed "${sample.gloss}" (${sample.english})`}
      caption={
        <>
          <span lang="es">{sample.gloss}</span> ({sample.english})
        </>
      }
      overlay={boxes ? <Boxes sample={sample} /> : undefined}
    />
  );
}

export function Ch17Handwriting() {
  const annotated = samples.find((s) => s.english === "smells bad");

  return (
    <>
      <h2 id="chapter-17">Chapter 17 — Writing SignWriting by Hand</h2>
      <p>
        Everything in this book so far was typeset by a computer. But
        SignWriting began on paper: through the late 1970s and early 1980s every
        SignWriting publication was prepared from handwritten pages, and people
        still take notes, write letters and study signs with nothing more than a
        pencil. This chapter explains how writing by hand differs from the
        printed symbols you have learned, and points to where you can go
        further. It is an introduction, not a full course.
      </p>

      <h2>Three ways to write</h2>
      <p>
        Valerie Sutton&rsquo;s handwriting lessons separate three styles. They
        use the same symbols; what changes is who the writing is for.
      </p>
      <div className="scroll-x" tabIndex={0} role="region" aria-label="Three ways to write SignWriting">
        <table>
          <thead>
            <tr>
              <th>Style</th>
              <th>Written for</th>
              <th>What it looks like</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Printing</th>
              <td>The reader</td>
              <td>
                The complete, standard symbols, as in this book. A computer
                prints them, but you can also print by hand, copying each symbol
                carefully.
              </td>
            </tr>
            <tr>
              <th scope="row">Handwriting</th>
              <td>The writer</td>
              <td>
                Quick daily writing for notes that will not be published.
                Symbols are simplified so they take fewer strokes, and writers
                develop personal shortcuts.
              </td>
            </tr>
            <tr>
              <th scope="row">Shorthand</th>
              <td>Speed</td>
              <td>
                A stenography system for recording signing as fast as it
                happens. It leaves so much out that the notes must be
                transcribed into handwriting or printing afterwards. Not covered
                here.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Handwriting is an advanced skill, in the same way children learn block
        letters before cursive. A handwritten symbol is a hint at the printed
        one, so both writer and reader need to know the printed symbols well
        enough to recognize them from a sketch. Learn to read and print first.
      </p>

      <h2>Simplifying the hand symbols</h2>
      <p>
        The slowest part of copying a printed symbol is the fill. Coloring half
        a square black with a pencil takes longer than drawing the rest of the
        sign, so handwriting replaces fills with lines:
      </p>
      <div className="handwriting-rules">
        {RULES.map((r) => (
          <div className="handwriting-rule" key={r.view}>
            <SgnwSymbol symbol={r.printed} />
            <span className="handwriting-rule__arrow" aria-hidden="true">
              →
            </span>
            <span className="handwriting-rule__drawn">{r.pencil}</span>
            <p>
              <strong>{r.view}.</strong> {r.rule}
            </p>
          </div>
        ))}
      </div>
      <p>The same idea carries over to the other handshapes:</p>
      <ul>
        <li>
          <strong>Extended fingers</strong> are drawn as in print, a line for
          each finger, often with a small gap between the line and the square.
        </li>
        <li>
          <strong>Flat hands</strong> get a point at the fingertips. The side
          view is shown with one thicker edge, and the back view with stripes
          instead of solid black.
        </li>
        <li>
          <strong>A thumb across the palm</strong> is a line half inside and
          half outside the square. On the back view the thumb becomes a double
          line, standing for the white cut in the printed black symbol.
        </li>
        <li>
          <strong>Hands parallel to the floor</strong> lose their top edge
          rather than getting the printed gap, when the symbol is a plain
          square with no fingers extended.
        </li>
      </ul>
      <p>
        These are conventions, not a standard. Expect every writer&rsquo;s hand
        to look a little different.
      </p>

      <h2>Real handwriting</h2>
      <p>
        These signs come from the <strong>VisSE corpus</strong>: over 1,100
        handwritten SignWriting entries for Spanish Sign Language (LSE), written
        by José María Lahoz-Bengoechea as private study notes while he learned
        the language. They were never meant as a dictionary, so read them as
        examples of handwriting rather than as reference signs. Look for the
        shortcuts above: stripes and hatching where print would be solid black,
        arrowheads drawn as quick triangles, contact stars as crossed strokes.
      </p>
      <div className="handwriting-samples">
        {samples.map((s) => (
          <HandwrittenSample key={s.image} sample={s} />
        ))}
      </div>

      <h2>Teaching a computer to read handwriting</h2>
      <p>
        Because every hand is different, handwritten SignWriting is hard for
        software to read. The{" "}
        <a href="https://www.ucm.es/visse">VisSE project</a> (
        <span lang="es">Visualizando la SignoEscritura</span>, &ldquo;Visualizing
        SignWriting&rdquo;) at Universidad Complutense de Madrid built tools to
        do it. Each handwritten sign, which the project calls a{" "}
        <em>logogram</em>, is broken into its separate symbols, or{" "}
        <em>graphemes</em>. Annotators drew a box around every grapheme and
        tagged what it is, and neural networks were trained on those boxes to
        find and name the symbols in new handwriting.
      </p>
      {annotated && <HandwrittenSample sample={annotated} boxes />}
      <p>Every grapheme falls into one of six classes:</p>
      <ul className="grapheme-classes">
        {CLASSES.map((c) => (
          <li key={c.id}>
            <code className={`grapheme-tag grapheme-box--${c.id}`}>{c.id}</code>{" "}
            <strong>{c.name}</strong>: {c.what}.
          </li>
        ))}
      </ul>
      <p>
        Notice that a movement arrow is not one grapheme. Its head and its
        shaft are boxed separately, because in handwriting they are separate
        strokes that combine freely. The project released three things:
      </p>
      <ul>
        <li>
          <a href="https://github.com/agarsev/quevedo">Quevedo</a>, a Python
          tool for annotating images with complex meaning, organizing datasets
          and training recognition networks.
        </li>
        <li>
          The <a href="https://doi.org/10.5281/zenodo.6337885">VisSE Corpus</a>,
          the annotated handwriting with trained networks, under CC BY-SA 4.0.
          Its annotation guide (
          <a href={asset("/docs/visse/Annotation_Guide.pdf")}>English</a>,{" "}
          <a href={asset("/docs/visse/Guia_Anotacion.pdf")} lang="es">
            español
          </a>
          ) defines every tag.
        </li>
        <li>
          The <a href="https://github.com/agarsev/visse-app">VisSE App</a>, a web
          app that takes a photo of handwritten SignWriting, identifies its
          parts, and explains each one in text with a 3D model of the hands.
        </li>
      </ul>

      <h2>A lesson plan for handwriting</h2>
      <p>
        This book does not yet teach handwriting step by step. If it did, the
        course could run like this. Each step needs only paper, a pencil, and
        the chapters you have already read.
      </p>
      <ol className="lesson-plan">
        <li>
          <strong>Print by hand.</strong> Copy printed signs from this book as
          exactly as you can, fills included. The goal is accuracy, not speed.
        </li>
        <li>
          <strong>Drop the fills.</strong> Rewrite the same signs using a center
          line for side views and a diagonal for back views. Practice on the
          three basic handshapes in all six orientations.
        </li>
        <li>
          <strong>Flat hands and thumbs.</strong> Add the pointed flat hand, its
          stripes and thick edge, and the thumb-across-palm line.
        </li>
        <li>
          <strong>Arrows and contact.</strong> Write movement arrows as a shaft
          plus a quick head, and the contact symbols as single strokes. Keep
          the black and white arrowheads distinguishable.
        </li>
        <li>
          <strong>Whole signs.</strong> Watch a sign from the Practice chapter,
          write it by hand, then compare with its printed form.
        </li>
        <li>
          <strong>Read other hands.</strong> Read the VisSE samples above and
          print them back out in full, or exchange notes with another learner.
        </li>
        <li>
          <strong>Your own hand.</strong> Take real notes. Keep the shortcuts
          you can still read a week later.
        </li>
      </ol>

      <h2>Resources</h2>
      <ul>
        <li>
          <a href="https://www.signwriting.org/lessons/cursive/">
            SignWriting Handwriting and Shorthand
          </a>
          , the directory of Valerie Sutton&rsquo;s lessons, including the
          history of writing by hand.
        </li>
        <li>
          <a href="https://www.signwriting.org/lessons/cursive/handwriting/">
            SignWriting Handwriting
          </a>
          , Lesson 1 (2007): the introduction, the symbol construction rules
          summarized above, a{" "}
          <a href="https://www.signwriting.org/lessons/cursive/handwriting/symbols.html">
            symbol chart
          </a>
          , and a{" "}
          <a href="https://www.SignWriting.org/archive/docs5/sw0473-US-SWHandwriting-Lesson1.pdf">
            printable assignment
          </a>
          .
        </li>
        <li>
          <a href="https://www.signwriting.org/lessons/cursive/handwriting/signs.html">
            The same signs in printing, handprinting, handwriting and shorthand
          </a>
          , side by side.
        </li>
      </ul>
      <p className="handwriting-credit">
        Handwritten samples from the VisSE Corpus of Spanish SignWriting by
        Antonio F. G. Sevilla, José María Lahoz-Bengoechea, Alberto Díaz Esteban
        and David Pascual García, licensed{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
        .
      </p>
    </>
  );
}
