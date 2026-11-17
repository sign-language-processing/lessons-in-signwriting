import { Figure } from "../components/Figure";
import { Col, Row } from "../components/Layout";
import { OrientationFillGame } from "../components/OrientationFillGame";
import { SgnwSign, SgnwSymbol } from "../components/Sgnw";
import { YouTubeVideo } from "../components/YouTubeVideo";
import { TRANSCRIPT_1, VIDEO_CREDITS } from "../content/videos";
import { asset } from "../lib/asset";

const KNOW_LEFT_SIGN = "𝠃𝤘𝤘񋾡𝣴𝣵񂇚𝣝𝣹񆇡𝣲𝣭";
const KNOW_RIGHT_SIGN = "𝠃𝤯𝤘񋾡𝣴𝣵񂇒𝤘𝣹񆇡𝤐𝣭";
const FEEL_LEFT_SIGN = "𝠃𝤘𝤘񆉁𝣞𝣷񃃙𝣤𝤆񎁡𝣴𝣵";
const FEEL_RIGHT_SIGN = "𝠃𝤮𝤘񆉁𝤘𝣷񃃑𝤑𝤆񎁑𝣴𝣵";

const IMG = {
  expressive: "/figures/ch2/ch2-expressive-viewpoint-drawing.png",
  receptive: "/figures/ch2/ch2-receptive-viewpoint-drawing.png",
  perspective1: "/figures/ch2/ch2-palm-of-hand-from-behind-drawing.png",
  perspective2: "/figures/ch2/ch2-palm-of-hand-signer-photo.png",
  sideHand: "/figures/ch2/ch2-side-of-hand-from-behind-drawing.png",
  backHand: "/figures/ch2/ch2-back-of-hand-from-behind-drawing.png",
  headDrawingLeft: "/figures/ch2/ch2-know-left-side-of-head-drawing.png",
  headDrawingRight: "/figures/ch2/ch2-know-right-side-of-head-drawing.png",
  knowLeftFaceFace: "/figures/ch2/ch2-side-of-face-see-through-face-drawing.png",
  knowLeftFaceHead: "/figures/ch2/ch2-side-of-face-head-from-behind-drawing.png",
  facePersonLeft: "/figures/ch2/ch2-know-on-cheek-kevin-photo.png",
  facePersonRight: "/figures/ch2/ch2-know-on-cheek-lucinda-photo.png",
};

const OVERLAY_STYLE: React.CSSProperties = {
  position: "absolute",
  top: "3%",
  right: "1%",
};
const OVERLAY_SIZE = 150;

/** Head drawing with the asymmetric face overlaid in the empty top corner. */
function FaceOverHead({ mirror }: { mirror: boolean }) {
  // The head drawing has whitespace at its top-left (where the wraparound
  // hand leaves room). The wrapping figure is sized to 80% and pushed to
  // one side via margin: auto. For the right-side variant we flip the whole
  // stack horizontally, which moves the face from top-left to top-right and
  // also flips the head so the hand reaches around the other side.
  return (
    <figure
      style={{
        width: "80%",
        marginInlineStart: mirror ? 0 : "auto",
        marginInlineEnd: mirror ? "auto" : 0,
      }}
    >
      <span
        style={{
          position: "relative",
          display: "inline-block",
          inlineSize: "100%",
          transform: mirror ? "scaleX(-1)" : undefined,
        }}
      >
        <img
          src={asset(IMG.knowLeftFaceHead)}
          alt={`Drawing of a head seen from behind, with a hand touching the ${mirror ? "right" : "left"} cheek`}
          style={{
            display: "block",
            width: "94%",
            marginInlineStart: "auto",
            marginBlockStart: "5%",
          }}
        />
        <img
          src={asset(IMG.knowLeftFaceFace)}
          alt="Drawing of the signer's face, as if seen through the back of the head"
          style={{
            position: "absolute",
            insetBlockStart: "0%",
            insetInlineStart: "0%",
            width: "27%",
            pointerEvents: "none",
          }}
        />
      </span>
    </figure>
  );
}

export function Ch2Viewpoints() {
  return (
    <>
      <h2 id="chapter-2">Chapter 2 — Viewpoints</h2>
      <YouTubeVideo
        videoId="0WdqJF_5iBk"
        title="Video 1 — Introduction to SignWriting"
        credits={VIDEO_CREDITS}
        transcript={TRANSCRIPT_1}
      />

      <h2>The Parts of a Sign</h2>
      <p>
        Every sign is built from a few parts working at once: the{" "}
        <strong>handshape</strong>, the <strong>orientation</strong> of the
        palm, the <strong>location</strong> where the sign is made, the{" "}
        <strong>movement</strong>, and the <strong>facial expressions</strong>{" "}
        and other non-manual signals of the face, head, and body.
      </p>
      <p>
        SignWriting can record all of them — not just the hands, but the
        non-manual signals too, down to breathing when it matters. That is what
        sets it apart from systems that only describe the hands. The chapters
        ahead take these one at a time: the <a href="#chapter-3">hands</a>,{" "}
        <a href="#chapter-4">contact</a>, <a href="#chapter-6">movement</a>, and
        the <a href="#chapter-10">face</a>, <a href="#chapter-11">head</a>, and{" "}
        <a href="#chapter-12">body</a>. We begin with the viewpoint.
      </p>

      <h2>Viewpoint</h2>
      <p>
        Because SignWriting mirrors the body, the first choice in writing any
        sign is the <strong>viewpoint</strong> — whose perspective you take.
        There are two: the Expressive and the Receptive. This book teaches
        reading and writing from the Expressive Viewpoint, the standard in
        SignWriting publications today. The Receptive Viewpoint is used only
        occasionally — when transcribing signs from video, or recording foreign
        signs in shorthand; for more on it, see{" "}
        <a href="#chapter-15">Chapter 15</a>.
      </p>

      <Row stretch>
        <Col>
          <h3>Expressive Viewpoint</h3>
          <p>
            When you are signing to someone else, you see signs from your own
            point of view. This is called the Expressive Viewpoint.
          </p>
          <p>
            SignWriting adopted this viewpoint in 1984, when Deaf writers asked
            to record signs the way they see them as they sign. It has been the
            standard ever since.
          </p>
          <Figure
            src={IMG.expressive}
            alt="Drawing of two signers seen from behind the nearer one, who sees the palm of her own raised hand"
            style={{ marginTop: "auto" }} />
        </Col>
        <Col>
          <h3>Receptive Viewpoint</h3>
          <p>
            When someone is facing you, signing to you, you view the signs as an
            observer. The signer's right side is your left side. This is called
            the Receptive Viewpoint.
          </p>
          <p>
            This was SignWriting's original standard, used from 1974 until 1984.
          </p>
          <Figure
            src={IMG.receptive}
            alt="Drawing of an observer, seen from behind, watching a signer who faces her with his palm held out"
            style={{ marginTop: "auto" }} />
        </Col>
      </Row>

      <h2>The Expressive Viewpoint</h2>
      <p>
        Read and write signs as if you are looking at your own hands, from your
        own perspective.
      </p>

      <h3>Neutral Space</h3>
      <p>
        By default, a sign is written in <strong>neutral space</strong> — the
        area just in front of your chest. The head, torso, arms, and neck are
        drawn only when a sign actually needs them. That is why most signs are
        written as hands alone, and a head appears only when the sign is made on
        or near the face, as in the examples further down this chapter.
      </p>

      <h3>Dominant Hand</h3>
      <p>
        Most signs have a <strong>dominant hand</strong> — the one doing more of
        the work (the right hand for right-handed signers, the left for
        left-handed signers). Like most SignWriting books, this book writes every
        sign from the right-handed perspective. Left-handed signers can simply
        mirror it, and in practice readers read signs in their own handedness —
        just as you understand both right- and left-handed signers in
        conversation.
      </p>

      <h3>Palm of Hand</h3>
      <p>
        When you see the palm of your hand, while you are signing, the symbol
        for the hand will be white, or hollow. The palm of the hand is always
        written with a white, hollow symbol.
      </p>

      <Row>
        <Figure
          src={IMG.perspective1}
          alt="Drawing of a signer seen from behind, holding up her right hand with the palm facing her"
          overlay={
            <SgnwSymbol symbol="񂇁" size={OVERLAY_SIZE} style={OVERLAY_STYLE} />
          }
        />
        <Figure
          src={IMG.perspective2}
          alt="Photo of a signer looking at the palm of her own raised hand"
        />
      </Row>

      <Row stretch>
        <Col>
          <h3>Side of Hand</h3>
          <p>
            When you see the side of your hand while you are signing, the symbol
            for the hand will be half black and half white.
          </p>
          <p>
            The white part of the symbol shows where the palm of the hand faces.
            The dark part represents the back of the hand.
          </p>
          <Figure
            src={IMG.sideHand}
            alt="Drawing of a signer seen from behind, holding up her right hand so she sees its side"
            style={{ marginTop: "auto" }}
            overlay={
              <SgnwSymbol symbol="񂇑" size={OVERLAY_SIZE} style={OVERLAY_STYLE} />
            }
          />
        </Col>
        <Col>
          <h3>Back of Hand</h3>
          <p>
            When you see the back of your hand while you are signing, the symbol
            will be black, or filled-in.
          </p>
          <p>
            The back of the hand is always written with a black, filled-in
            symbol.
          </p>
          <Figure
            src={IMG.backHand}
            alt="Drawing of a signer seen from behind, holding up her right hand so she sees the back of it"
            style={{ marginTop: "auto" }}
            overlay={
              <SgnwSymbol symbol="񂇡" size={OVERLAY_SIZE} style={OVERLAY_STYLE} />
            }
          />
        </Col>
      </Row>

      <OrientationFillGame />

      <h2>Sides of the Head</h2>
      <p>
        The head is written with a circle, viewed from the back. The symbol for
        the hand is placed on the side of the head it is near. In ASL, this sign
        means "know". An asterisk means touch.
      </p>
      <Row>
        <Col>
          <h3>Left Side of Head</h3>
          <SgnwSign
            sign={KNOW_LEFT_SIGN}
            video="/videos/know/know.mp4"
            videoMirror
          />
          <Figure
            src={IMG.headDrawingLeft}
            alt="Drawing of a head seen from behind, with the fingertips of a flat hand touching its left side"
          />
        </Col>
        <Col>
          <h3>Right Side of Head</h3>
          <SgnwSign sign={KNOW_RIGHT_SIGN} video="/videos/know/know.mp4" />
          <Figure
            src={IMG.headDrawingRight}
            alt="Drawing of a head seen from behind, with the fingertips of a flat hand touching its right side"
          />
        </Col>
      </Row>

      <h2>Sides of the Face</h2>
      <p>
        Pretend you can see through the back of the head. You are reading and
        writing how your face <strong>feels</strong> when you sign. In ASL,
        this sign also means "know". Two asterisks mean touching two times.
      </p>
      <Row>
        <Col>
          <h3>Left Side of Face</h3>
          <SgnwSign sign={FEEL_LEFT_SIGN} />
          <FaceOverHead mirror={false} />
          <Figure
            src={IMG.facePersonLeft}
            alt="Photo of Kevin Clark touching his fingertips to his cheek, mirrored to show the left side"
            imgStyle={{ transform: "scaleX(-1)" }}
          />
        </Col>
        <Col>
          <h3>Right Side of Face</h3>
          <SgnwSign sign={FEEL_RIGHT_SIGN} />
          <FaceOverHead mirror={true} />
          <Figure
            src={IMG.facePersonRight}
            alt="Photo of Lucinda O'Grady Batch touching her fingertips to her right cheek"
          />
        </Col>
      </Row>
    </>
  );
}
