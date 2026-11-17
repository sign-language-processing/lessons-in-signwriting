import { ActionFingersTree } from "../components/ActionFingersTree";
import { BasicHandshapesGame } from "../components/BasicHandshapesGame";
import { Figure } from "../components/Figure";
import { FingerDirectionGrid } from "../components/FingerDirectionGrid";
import { Fingerspelling } from "../components/Fingerspelling";
import { FingerspellingAlphabetGame } from "../components/FingerspellingAlphabetGame";
import { FingerspellingPractice } from "../components/FingerspellingPractice";
import { HandGroupsExplorer } from "../components/HandGroupsExplorer";
import { HandshapeExamples } from "../components/HandshapeExamples";
import { HandshapeExplorer } from "../components/HandshapeExplorer";
import { HeelViewTable } from "../components/HeelView";
import { Grid } from "../components/Layout";
import { usePractice } from "../components/PracticeContext";
import { RootShapePractice } from "../components/RootShapePractice";
import { WatchAndName } from "../components/WatchAndName";
import { HandGroupSymbolGame } from "../components/HandGroupSymbolGame";
import { HANDSHAPE_GROUP_GAME } from "../lib/watchGames";
import { SgnwSign, SgnwSymbol } from "../components/Sgnw";
import { asset } from "../lib/asset";
import { YouTubeVideo } from "../components/YouTubeVideo";
import { TRANSCRIPT_2, VIDEO_CREDITS } from "../content/videos";

const CAT_IN_HAT_VP =
  "𝠃𝥩𝤘񆿄𝤪𝣙񌏁𝣴𝣵񃇲𝤮𝣃񀂁𝥊𝢤񁻒𝤒𝣙񋦦𝥕𝢝 𝠃𝤢𝥉񌖡𝣴𝣴񂱑𝤒𝤹񂱙𝣬𝤹񈙁𝤒𝤗񈙑𝣬𝤗񎁑𝣴𝣴 񏌁𝣢𝤂 𝠃𝥞𝤗񌕁𝣴𝣴񁻒𝤖𝣣񃇲𝥃𝢿񇀨𝤫𝣕 𝠃𝤼𝤳񌕁𝣴𝣴񁶑𝤢𝣽񁶙𝣐𝣼񇆥𝤢𝤥񇆵𝣏𝤥 𝠃𝤶𝥑񌕁𝣴𝣴񎁑𝣴𝣴񁻱𝤞𝤂񁻹𝣗𝤂񃈗𝤡𝤸񃈟𝣚𝤸񇆥𝤝𝤦񇆵𝣑𝤧 𝠃𝤣𝥢񀁒𝤅𝤬񀁚𝣨𝤻񆕁𝤁𝥄񆿅𝤁𝥓񌕁𝣴𝣴񎁑𝣴𝣴 𝠃𝤲𝥢񎁑𝣴𝣴񌕁𝣴𝣴񃨁𝤐𝤟񃨉𝣤𝤟񉴽𝣟𝤺񉴥𝤛𝤺 񏊡𝣡𝤂 𝠃𝤻𝥆񌏁𝣴𝣴񍘡𝣴𝣴񎂡𝣴𝣴񁳀𝣑𝤗񆿕𝣠𝤷񎥁𝣯𝤓񆿅𝤠𝤵񁲸𝤠𝤗 𝠃𝤞𝥘񀠺𝣯𝤿񎁁𝣴𝣴񆿅𝤇𝤩񀠲𝤃𝤽񌓡𝣴𝣴 𝠃𝤲𝥘񎁁𝣴𝣴񌓡𝣴𝣴񂤩𝣹𝥄񃈳𝤅𝤩񆊱𝤐𝥁 𝠃𝤯𝥘񂇒𝤇𝤤񂇚𝣯𝤤񌓡𝣴𝣴񇕥𝤛𝤹񇕽𝣠𝤺 񏊡𝣡𝤂 𝠃𝤾𝥓񌖡𝣴𝣴񍪡𝣴𝣴񎲬𝤕𝤼񂇸𝤧𝤫񎴇𝣗𝥌񂈗𝣺𝥇񉖣𝣩𝤟 𝠃𝤤𝥐񌕁𝣴𝣴񍤡𝣴𝣴񆄱𝤕𝤢񆄹𝣩𝤢񈟃𝤖𝤵񈟗𝣫𝤴 𝠃𝤶𝥑񌕁𝣴𝣴񍤡𝣴𝣴񁻱𝤞𝤂񁻹𝣗𝤂񃈗𝤡𝤸񃈟𝣚𝤸񇆥𝤝𝤦񇆵𝣑𝤧 񏌁𝣢𝤂";

const CAT_IN_HAT_CREDITS = (
  <p>
    <em>The Cat in the Hat</em> in ASL, page 1. SignWriting transcription from{" "}
    <a href="http://www.signbank.org/SignPuddle1.6/canvas.php?ui=1&amp;sgn=5&amp;sid=144">
      SignPuddle
    </a>
    .
  </p>
);

type ThumbRow = {
  hand: string;
  handAlt: string;
  dot: string;
  line: string | { image: string };
};

const THUMB_ROWS: ThumbRow[] = [
  {
    hand: "/hands/01-10/01-10-001/01-10-001-01-01.png",
    handAlt: "Photo of the Thumb Hand seen from the palm",
    dot: "񅯡",
    line: "񅯡",
  },
  {
    hand: "/hands/01-10/01-10-001/01-10-001-01-02.png",
    handAlt: "Photo of the Thumb Hand seen from the side, thumb towards the reader",
    dot: "񅯱",
    line: { image: "/figures/ch3/ch3-thumb-hand-side-view-line-symbol.png" },
  },
  {
    hand: "/hands/01-10/01-10-001/01-10-001-01-03.png",
    handAlt: "Photo of the Thumb Hand seen from the back",
    dot: "񅰁",
    line: "񅰁",
  },
];

function ThumbWritingTable() {
  return (
    <table className="thumb-writing-table">
      <thead>
        <tr>
          <th>Dot (Official)</th>
          <th>Hand</th>
          <th>Line</th>
        </tr>
      </thead>
      <tbody>
        {THUMB_ROWS.map((row) => (
          <tr key={row.hand}>
            <td>
              <SgnwSymbol symbol={row.dot} size={56} />
            </td>
            <td>
              <img src={asset(row.hand)} alt={row.handAlt} />
            </td>
            <td>
              {typeof row.line === "string" ? (
                <SgnwSymbol symbol={row.line} size={56} />
              ) : (
                <img
                  src={asset(row.line.image)}
                  alt="Side-view Thumb Hand symbol with the thumb written as a line on its dark side"
                  style={{ width: 45, height: "auto" }}
                />
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function SymbolCell({ symbol, caption }: { symbol: string; caption: string }) {
  return (
    <figure style={{ margin: 0 }}>
      <figcaption>{caption}</figcaption>
      <SgnwSymbol symbol={symbol} />
    </figure>
  );
}

const IMG = {
  closedFist: "/figures/ch3/ch3-closed-fist-drawing.png",
  openFist: "/figures/ch3/ch3-open-fist-drawing.png",
  flatHand: "/figures/ch3/ch3-flat-hand-drawing.png",
  aslNumber1: "/figures/ch3/ch3-asl-number-1-drawing.png",
  aslLetterD: "/figures/ch3/ch3-asl-letter-d-drawing.png",
  expFront1: "/figures/ch3/ch3-flat-hand-front-view-palm-photo.png",
  expFront2: "/figures/ch3/ch3-flat-hand-front-view-side-photo.png",
  expFront3: "/figures/ch3/ch3-flat-hand-front-view-back-photo.png",
  expTop1: "/figures/ch3/ch3-flat-hand-top-view-palm-photo.png",
  expTop2: "/figures/ch3/ch3-flat-hand-top-view-side-photo.png",
  expTop3: "/figures/ch3/ch3-flat-hand-top-view-back-photo.png",
  center: "/figures/ch3/ch3-hands-relate-to-center-diagram.png",
  wallPlane: "/figures/ch3/ch3-wall-plane-distances-diagram.png",
  floorPlane: "/figures/ch3/ch3-floor-plane-heights-diagram.png",
  side1: "/figures/ch3/ch3-fingers-to-side-front-view-photo.png",
  side2: "/figures/ch3/ch3-fingers-to-side-top-view-photo.png",
  toFace1: "/figures/ch3/ch3-fingers-toward-center-diagram.png",
  toUp1: "/figures/ch3/ch3-angle-hands-fingers-up-diagram.png",
};

export function Ch3Hands() {
  const practice = usePractice();
  return (
    <>
      <h2 id="chapter-3">Chapter 3 — Hands</h2>
      <YouTubeVideo
        videoId="ttkMauu_I60"
        title="Video 2 — SignWriting Basics"
        credits={VIDEO_CREDITS}
        transcript={TRANSCRIPT_2}
      />
      <h2>3 Basic Handshapes</h2>
      <p>
        Hand symbols are <strong>iconic</strong> — the symbol looks like what
        the hand is doing. That is the key to learning them: instead of
        memorizing hundreds of shapes, you draw what you see. It starts with
        three basic shapes.
      </p>

      <Grid columns="2fr 1fr 1fr" gap="0" justify="stretch">
        <div>
          <h2>Closed Fist</h2>
          <p>
            When the fingertips touch the palm of the hand, it is called a
            Closed Fist. A Closed Fist is written with a square.
          </p>
        </div>
        <figure style={{ margin: 0 }}>
          <SgnwSymbol symbol="񆄡" />
        </figure>
        <Figure
          src={IMG.closedFist}
          alt="Drawing of a hand in a Closed Fist, fingertips touching the palm"
          style={{ margin: 0 }}
          imgStyle={{ maxHeight: 100, width: "auto" }}
        />

        <div>
          <h2>Open Fist</h2>
          <p>
            When the fingertips touch each other, it is called an Open Fist. An
            Open Fist is written with a circle.
          </p>
        </div>
        <figure style={{ margin: 0 }}>
          <SgnwSymbol symbol="񂱁" />
        </figure>
        <Figure
          src={IMG.openFist}
          alt="Drawing of a hand in an Open Fist, fingertips touching each other"
          style={{ margin: 0 }}
          imgStyle={{ maxHeight: 100, width: "auto" }}
        />

        <div>
          <h2>Flat Hand</h2>
          <p>
            When the fingers stretch straight up, and touch each other, it is
            called a Flat Hand. A Flat Hand is written with a rectangle, with a
            tip for the fingertips.
          </p>
        </div>
        <figure style={{ margin: 0 }}>
          <SgnwSymbol symbol="񂇁" />
        </figure>
        <Figure
          src={IMG.flatHand}
          alt="Drawing of a Flat Hand, fingers straight up and touching each other"
          style={{ margin: 0 }}
          imgStyle={{ maxHeight: 100, width: "auto" }}
        />
      </Grid>
      <BasicHandshapesGame />

      <h2>Usage in ASL</h2>

      <Grid columns="1fr 1fr" gap="1.5em" align="center">
        <div>
          <h3>Closed Fist</h3>
          <p>
            Both the letter S and the number 1 in ASL are written with a square
            for the Closed Fist, since the fingertips touch the palm.
          </p>
        </div>
        <Grid columns="1fr 1fr" gap="0.5em" align="end">
          <SgnwSymbol symbol="񆄡" />
          <SgnwSymbol symbol="񀀁" />
          <Figure
            src={IMG.closedFist}
            alt="Drawing of the ASL letter S handshape, a Closed Fist"
            style={{ margin: 0 }}
            imgStyle={{ width: 80, height: "auto" }}
          />
          <Figure
            src={IMG.aslNumber1}
            alt="Drawing of the ASL number 1 handshape, a Closed Fist with the index finger up"
            style={{ margin: 0 }}
            imgStyle={{ width: 80, height: "auto" }}
          />
        </Grid>
      </Grid>

      <Grid columns="1fr 1fr" gap="1.5em" align="center">
        <div>
          <h3>Open Fist</h3>
          <p>
            Both the letter O and the letter D in ASL are written with a circle
            for the Open Fist, since the fingertips touch each other.
          </p>
        </div>
        <Grid columns="1fr 1fr" gap="0.5em" align="end">
          <SgnwSymbol symbol="񂱁" />
          <SgnwSymbol symbol="񀁡" />
          <Figure
            src={IMG.openFist}
            alt="Drawing of the ASL letter O handshape, an Open Fist"
            style={{ margin: 0 }}
            imgStyle={{ width: 80, height: "auto" }}
          />
          <Figure
            src={IMG.aslLetterD}
            alt="Drawing of the ASL letter D handshape, an Open Fist with the index finger up"
            style={{ margin: 0 }}
            imgStyle={{ width: 80, height: "auto" }}
          />
        </Grid>
      </Grid>

      <h2>Rootshapes</h2>
      <p>
        Like roots to a tree, Rootshapes provide the foundation for all hand
        symbols. Rootshapes are determined by the shape of the LOWEST finger in
        the handshape. For example, a square for a TIGHT Fist must have at
        least one finger touching the palm of the hand. A circle for an OPEN
        fist, has at least one finger close to the palm of the hand, but not
        touching the palm of the hand.
      </p>
      <Grid columns="auto 1fr" gap="0.75em 1em" align="center" justify="start">
        <SgnwSymbol symbol="񆄡" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Tight Fist</strong> — at least 1 finger touches palm
        </p>

        <SgnwSymbol symbol="񂱁" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Circle</strong> — at least 1 fingertip touches thumbtip in a
          curve, or at least 1 curved finger is close to palm of hand
        </p>

        <SgnwSymbol symbol="񂲡" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Oval</strong> — fingertip and thumbtip touch in a longer,
          narrower closed curve than the Circle
        </p>

        <SgnwSymbol symbol="񂯡" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Curlicue</strong> — the fingers curl inward toward the palm in
          a tight spiral
        </p>

        <SgnwSymbol symbol="񂣡" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Cup</strong> — at least 1 finger is curved at the Middle
          Joint &amp; Tip Joint. There is NO bend or curve at the Knuckle
          Joint.
        </p>

        <SgnwSymbol symbol="񂻡" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Hinge</strong> — at least 1 finger bends at the Knuckle
          Joint, while the Middle Joint and Tip Joint lock completely
          straight.
        </p>

        <SgnwSymbol symbol="񃇡" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Angle</strong> — the Hinge, with fingertips and thumb tip
          touching
        </p>

        <SgnwSymbol symbol="񁪡" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Flat Thumb Across</strong> — thumb across palm, four fingers
          straight up with no bends
        </p>

        <SgnwSymbol symbol="񂇁" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Flat</strong> — five fingers straight up with no bends
        </p>

        <SgnwSymbol symbol="񂊑" style={{ justifySelf: "center" }} />
        <p style={{ margin: 0 }}>
          <strong>Flat Heel</strong> — the Flat hand seen from the heel, written
          from the Wrist (heel-of-hand) View
        </p>
      </Grid>

      <RootShapePractice />

      <h2>Action Fingers</h2>
      <p>
        Once the Rootshape is established, the lines for the fingers are
        attached. The finger lines are called Action Fingers. They extend from
        the root of the hand like branches on a tree. Action Fingers are more
        important than the Rootshape, because they are looked at first, just as
        observers look at the branches of a tree first. Readers focus on Action
        Fingers first, since they give meaning to the handshape.
      </p>
      <ActionFingersTree />

      <h2>Adding Fingers</h2>
      <p>
        Start from the rootshape — a square for the Closed Fist, a circle for
        the Open Fist, a rectangle with a tip for the Flat Hand — and add one
        line for every finger that sticks up. One finger adds one line, two
        fingers add two lines, all five spread fingers add five lines.
      </p>
      <Grid columns="1fr 1fr 1fr" gap="1em" align="end">
        <strong>Rootshape</strong>
        <strong>1 Finger Up</strong>
        <strong>More Fingers Up</strong>

        <SymbolCell symbol="񆄡" caption="Closed Fist" />
        <SymbolCell symbol="񀀁" caption="1 finger up — Closed Fist" />
        <SymbolCell symbol="񀕁" caption="2 fingers up — Closed Fist" />

        <SymbolCell symbol="񂱁" caption="Open Fist" />
        <SymbolCell symbol="񀁡" caption="1 finger up — Open Fist" />
        <SymbolCell symbol="񀖡" caption="2 fingers up — Open Fist" />

        <SymbolCell symbol="񂇁" caption="Flat Hand" />
        <SymbolCell symbol="񂋡" caption="Thumb out — Flat Hand" />
        <SymbolCell symbol="񁲁" caption="5 fingers spread — Flat Hand" />
      </Grid>

      <h2>Expressive Front View</h2>
      <p>
        Signs are written from the signer's expressive viewpoint. Imagine
        standing BEHIND the signer, copying what the signer does and feels.
      </p>
      <p>
        The palm-facing rule from Chapter 2 — white palm, half-white side,
        black back — is <strong>one rule that holds for every handshape</strong>.
        You never memorize it per hand: just ask what you see, and color the
        symbol to match.
      </p>
      <Grid columns="1fr 2fr" gap="1.5em" align="center">
        <Figure
          src={IMG.expFront1}
          alt="Photo from behind a signer holding up a flat hand parallel with the front wall, palm facing him"
          style={{ margin: 0 }}
        />
        <div>
          <h3 style={{ marginTop: 0 }}>
            <SgnwSymbol symbol="񂇁" /> Palm of Hand
          </h3>
          <p>The palm of the hand is written with a white or hollow symbol.</p>
          <p>
            <strong>Front View — Parallel with Wall Plane:</strong> the hand is
            parallel to the Front Wall. The white symbol shows that the palm
            faces towards your body, towards the reader.
          </p>
        </div>

        <Figure
          src={IMG.expFront2}
          alt="Photo from behind a signer holding up a flat hand parallel with the front wall, its side facing him"
          style={{ margin: 0 }}
        />
        <div>
          <h3 style={{ marginTop: 0 }}>
            <SgnwSymbol symbol="񂇑" /> Side of Hand
          </h3>
          <p>
            The side of the hand is written with a symbol that is half-white
            and half-dark. The half-white section shows the direction of the
            palm. The half-dark section represents the back of the hand.
          </p>
          <p>
            <strong>Front View — Parallel with Wall Plane:</strong> the hand is
            parallel to the Front Wall. The thumb of the hand faces towards
            your body.
          </p>
        </div>

        <Figure
          src={IMG.expFront3}
          alt="Photo from behind a signer holding up a flat hand parallel with the front wall, the back of the hand facing him"
          style={{ margin: 0 }}
        />
        <div>
          <h3 style={{ marginTop: 0 }}>
            <SgnwSymbol symbol="񂇡" /> Back of Hand
          </h3>
          <p>
            The back of the hand is written with a black or filled-in symbol.
          </p>
          <p>
            <strong>Front View — Parallel with Wall Plane:</strong> the hand is
            parallel to the Front Wall. The black symbol shows that the back of
            the hand faces towards your body.
          </p>
        </div>
      </Grid>

      <h2>Expressive Top View</h2>
      <p>
        Signs are written from the signer's expressive viewpoint. Imagine
        looking down on the position of the signer, from a bird's eye view.
      </p>
      <Grid columns="1fr 2fr" gap="1.5em" align="center">
        <Figure
          src={IMG.expTop1}
          alt="Photo from above of a signer reaching a flat hand forward, parallel with the floor, palm up"
          style={{ margin: 0 }}
        />
        <div>
          <h3 style={{ marginTop: 0 }}>
            <SgnwSymbol symbol="񂇱" /> Palm of Hand
          </h3>
          <p>
            <strong>Top View — Parallel with Floor Plane:</strong> the hand is
            parallel to the floor. You are looking down at your palm from
            overhead. The white symbol has a space at the knuckle joint
            representing the Horizon Line. A hand symbol with the Horizon Line
            crossing over the knuckles means the hand is "parallel with the
            floor" read from the Top View.
          </p>
        </div>

        <Figure
          src={IMG.expTop2}
          alt="Photo from above of a signer reaching a flat hand forward, parallel with the floor, thumb side up"
          style={{ margin: 0 }}
        />
        <div>
          <h3 style={{ marginTop: 0 }}>
            <SgnwSymbol symbol="񂈁" /> Side of Hand
          </h3>
          <p>
            <strong>Top View — Parallel with Floor Plane:</strong> the hand is
            parallel to the floor. You are looking down at the side of your
            hand (your thumb) from overhead. The hand symbol has a space at the
            knuckle joint representing the Horizon Line.
          </p>
        </div>

        <Figure
          src={IMG.expTop3}
          alt="Photo from above of a signer reaching a flat hand forward, parallel with the floor, back of the hand up"
          style={{ margin: 0 }}
        />
        <div>
          <h3 style={{ marginTop: 0 }}>
            <SgnwSymbol symbol="񂈑" /> Back of Hand
          </h3>
          <p>
            <strong>Top View — Parallel with Floor Plane:</strong> the hand is
            parallel to the floor. You are looking down at the back of your
            hand from overhead. The hand symbol has a space at the knuckle
            joint, representing the Horizon Line.
          </p>
        </div>
      </Grid>

      <div className="practice-launch" data-no-print>
        <button
          type="button"
          className="practice-launch__button"
          onClick={() => practice.open()}
        >
          🤚 Hand Orientation Practice
        </button>
        <p className="practice-launch__hint">
          Match each handshape symbol to the photo of the hand it represents.
        </p>
      </div>

      <h2>Hands Relate to Center</h2>
      <p>
        In the International SignWriting Alphabet, all hand symbols are
        designed to relate to the Center of the Body. Imagine a Center Line
        going down the center of your body. The Majority of Action Fingers are
        directed towards the center. Left hands are written to the left of the
        Center Line. Right hands are written to the right of the Center Line.
      </p>
      <Figure
        src={IMG.center}
        alt="Three photos of a signer from behind with both hands raised either side of a red Center Line, each hand labelled with its mirrored left-hand or right-hand symbol"
      />

      <h2>The Wall Plane</h2>
      <p>
        Hand symbols parallel to the Front Wall look the same whether they are
        far from the chest, close to or touching the chest, or behind the body.
        You can FEEL the position of the palm facing. It remains the same
        symbol no matter how close or far it is.
      </p>
      <Figure
        src={IMG.wallPlane}
        alt="Photo of a signer from behind with a flat hand shown at seven distances from the body, the same white hand symbol beside each one"
      />

      <h2>The Floor Plane</h2>
      <p>
        Hand symbols parallel to the Floor look the same whether they are high
        above the head, in the middle in front of your chest, or low at hip
        level. You can FEEL the position of the palm facing. It remains the
        same symbol no matter how high or low it is.
      </p>
      <Figure
        src={IMG.floorPlane}
        alt="Photo of a signer from behind with a fist shown at five heights from above the head to hip level, the same symbol beside each one"
      />

      <h2>Hands Pointing to the Side</h2>
      <p>
        Hand symbols with the fingers pointing to the side can be written from
        the Front View, parallel to the Front Wall Plane, or from the Top View,
        parallel to the Floor Plane. Both symbols are correct, since
        side-to-side can be seen from the Front View or the Top View. Choose to
        write the simpler symbols seen from the Front View, parallel to the
        Front Wall, since they are less complicated for quick reading:
      </p>
      <Grid columns="1fr 2fr" gap="1.5em" align="center">
        <Figure
          src={IMG.side1}
          alt="Photo from behind a signer whose flat hand points to the side with the palm facing him, beside a white hand symbol pointing sideways"
          style={{ margin: 0 }}
        />
        <div>
          <h3 style={{ marginTop: 0 }}>Choose the Front View</h3>
          <p>
            The Front View writes the palm of the hand with a white or hollow
            symbol.
          </p>
          <p>
            <strong>Front View Is Easier to Read:</strong> when the fingers
            point to the side wall, it is best to write the symbol parallel to
            the Front Wall because the symbol is easier to read.
          </p>
        </div>

        <Figure
          src={IMG.side2}
          alt="Photo from above of a signer whose flat hand points to the side, beside a half-dark hand symbol with a gap at the knuckles"
          style={{ margin: 0 }}
        />
        <div>
          <h3 style={{ marginTop: 0 }}>Top View Is Correct but…</h3>
          <p>
            The Top View of the hand is written with a half-white half-dark
            symbol with the Horizon Line across the knuckles.
          </p>
          <p>
            <strong>Top View Is Harder to Read:</strong> when the fingers point
            to the side wall, it is correct to write the symbol parallel to the
            Floor, but it is harder to read and therefore not recommended.
          </p>
        </div>
      </Grid>

      <h2>Palm Facing: Examples</h2>
      <p>
        Pick a handshape and a plane (parallel with the front wall, or
        parallel with the floor) to see the three palm-facing variants — palm,
        side, and back — alongside the matching hand photos.
      </p>
      <HandshapeExplorer />

      <h2>10 Groups of Hands</h2>
      <p>
        There are ten groups of hand symbols in the International SignWriting
        Alphabet. The hands are grouped according to which fingers are used.
        These ten groups are the beginning of the Sign Symbol Sequence, the
        order of symbols used to look up signs in SignWriting dictionaries by
        Sign-Symbols. Handshapes used in all signed languages are included. All
        ten groups are listed on the following pages. An easy way to remember
        these groups is to count from one to ten in American Sign Language
        (ASL).
      </p>
      <p>
        Don't try to memorize them all. Browse the groups to get familiar with
        them — because the symbols are iconic, you can read and write any
        handshape from its rootshape, its action fingers, and what you see of
        the palm.
      </p>
      <HandGroupsExplorer />
      <WatchAndName game={HANDSHAPE_GROUP_GAME} />
      <HandGroupSymbolGame />

      <details className="info-box">
        <summary>Two Ways to Write Thumb Towards Reader</summary>
        <p>
          The side view of the Thumb Hand can be written in two ways. The dot
          for the thumb projecting directly toward the reader is the official
          symbol of the ISWA 2010. But some writers choose to write a line for
          the thumb to the side, rather than the dot. The line for the thumb
          is always placed on the dark side of the symbol. Both methods mean
          the same thing and are correct.
        </p>
        <ThumbWritingTable />
      </details>
      <h2>Fingerspelling</h2>
      <p>
        Hand shapes, often by themselves, are used to represent letters in many
        sign languages, allowing signers to assemble words letter by letter.
      </p>
      <Fingerspelling />
      <FingerspellingAlphabetGame />
      <FingerspellingPractice />

      <h2>Heel of Hand or Top View?</h2>
      <p>
        Flat hands with the fingers pointing straight forward, with the arm
        parallel to the Floor Plane, can be written from a special viewpoint
        called the Heel of Hand "Wrist View", or from the traditional Top View.
      </p>
      <p>
        <strong>Two Ways to Write The Same Handshape</strong> — use either
        symbol.
      </p>
      <HeelViewTable
        rows={[
          {
            photo: "person-176-a.png",
            altPhoto: "person-176-b.png",
            symbolL: "񂊕",
            symbolR: "񂈑",
          },
          { photo: "person-177.png", symbolL: "񂍕", symbolR: "񂌱" },
          {
            photo: "person-178-a.png",
            symbolL: "񁳵",
            symbolR: "񁳑",
          },
          {
            photo: "person-178-b.png",
            symbolL: "񁹵",
            symbolR: "񁹑",
          },
          {
            photo: "person-178-c.png",
            symbolL: "񁶵",
            symbolR: "񁶑",
          },
        ]}
      />

      <h2>Heel of Hand or Top View?</h2>
      <p>
        Fists with the knuckles directed straight forward, with the arm
        parallel to the Floor Plane, can be written from a special viewpoint
        called the Heel of Hand "Wrist View", or from the traditional Top View.
      </p>
      <HeelViewTable
        rows={[
          { photo: "person-179.png", symbolL: "񆆕", symbolR: "񆅱" },
          { photo: "person-180.png", symbolL: "񅱕", symbolR: "񅰱" },
        ]}
      />

      <h2>Finger Direction Is Meaningful</h2>
      <p>
        Two ways to write the same position: the Top View of the Back of the
        Hand can be written at a slant. Some writers feel this looks more like
        real life, because the fingers are directed down. Both angles are
        correct.
      </p>
      <FingerDirectionGrid />

      <h2>Action Fingers Directed Towards The Face</h2>
      <p>
        Finger direction relates to the Center of the Body. Action Fingers that
        bend at the knuckle joint in Angle, Hinge, Cup or Curve hand positions
        direct the fingers into the Center of the Body. The white palm shows
        the palm is facing the body, with a slight hint that the palm is
        slightly turned toward the Center too.
      </p>
      <p>
        <strong>Fingers Are Directed Toward the Center</strong> — when the palm
        is facing the body.
      </p>
      <Figure
        src={IMG.toFace1}
        alt="Diagram: a signer seen from behind holds two bent hands either side of a red Center Line, with the left-hand and right-hand symbols above, their Action Fingers pointing in toward the center"
      />
      <p>Some ASL signs as examples:</p>
      <HandshapeExamples set="toFace" />

      <h2>Action Fingers Directed Up</h2>
      <h3>Angle Hand Symbols</h3>
      <p>Point the tip of the angled fingers in meaningful directions.</p>
      <p>
        When writing Angle Hands, write the direction of the fingers based on
        what "feels correct" for the meaning of the sign. Then look at your
        palm. Where is the palm facing? If the palm is facing the ceiling, then
        it is parallel to the floor. It will be white with a space at the
        knuckle joint.
      </p>
      <Figure
        src={IMG.toUp1}
        alt="Diagram: the ASL sign for WET or SOFT written with Angle Hand symbols whose fingers are directed up, beside hand photos of the starting and ending handshapes"
      />
      <div className="catinhat">
        <YouTubeVideo
          videoId="HK8Xb6vmjBA"
          title="The Cat in the Hat in ASL — page 1"
          credits={CAT_IN_HAT_CREDITS}
        />
        <div className="catinhat__vp">
          <sgnw-vp vp={CAT_IN_HAT_VP} colorize="true"></sgnw-vp>
        </div>
      </div>
      <p>Some ASL signs as examples:</p>
      <HandshapeExamples set="toUp" />

      <h2>Action Fingers Directed Out (Away From The Body)</h2>
      <p>
        This is very rare. If the majority of Action Fingers are directed to
        the outside, away from the Center of the Body, as in the sign for FAIRY
        GODMOTHER in ASL, then it is written pointing out.
      </p>
      <figure style={{ textAlign: "center" }}>
        <SgnwSign sign="𝠃𝥮𝤣񌏁𝣳𝣵񍝁𝣳𝣵񎣡𝣱𝤟񃀒𝤗𝤉񃀚𝣛𝤉񈗧𝤶𝤎񈗳𝣅𝤏񃀑𝢤𝤎񃀙𝥌𝤎񆲅𝥘𝤄񆲅𝢝𝤃" />
        <figcaption>
          Action fingers directed to the outside in the sign for "Fairy
          Godmother" —{" "}
          <a
            href="https://signwriting.org/library/children/cinderella/cind10.html"
            target="_blank"
            rel="noreferrer"
          >
            signwriting.org
          </a>
        </figcaption>
      </figure>
    </>
  );
}
