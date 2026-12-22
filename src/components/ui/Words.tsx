import { Fragment } from "react";

/** Splits text into masked words for the headline animations. Reads as normal text to assistive tech. */
export function Words({ text, riseFrom }: { text: string; riseFrom?: number }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <Fragment key={i}>
      <span className="word">
        <span
          className={riseFrom === undefined ? undefined : "rise"}
          style={riseFrom === undefined ? undefined : { animationDelay: `${riseFrom + i * 0.08}s` }}
        >
          {word}
        </span>
      </span>
      {i < words.length - 1 && " "}
    </Fragment>
  ));
}
