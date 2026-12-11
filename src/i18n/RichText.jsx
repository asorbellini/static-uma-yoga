import { Trans } from "react-i18next";

// Tags allowed inside translated strings, e.g. "Il <b>Sito</b> ... <br/>".
// Pages can add or override tags (links, custom styles) through `components`.
const RICH_TEXT_COMPONENTS = {
  b: <b />,
  strong: <strong />,
  em: <em />,
  u: <u />,
  br: <br />,
  i: <span className="italic" />,
  bold: <span className="font-bold" />,
  underline: <span className="underline" />,
};

/** Renders a translation that contains inline markup (see RICH_TEXT_COMPONENTS). */
export default function RichText({ i18nKey, values, components }) {
  return (
    <Trans
      i18nKey={i18nKey}
      values={values}
      components={components ? { ...RICH_TEXT_COMPONENTS, ...components } : RICH_TEXT_COMPONENTS}
    />
  );
}
