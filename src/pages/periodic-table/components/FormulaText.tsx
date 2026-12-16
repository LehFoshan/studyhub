import { Fragment } from 'react';

const TOKEN_PATTERN = /[A-Z][a-z]?|[()[\]]|[0-9\u2080-\u2089]+|[^A-Za-z0-9()[\u2080-\u2089]+/g;

interface FormulaTextProps {
  formula: string;
  className?: string;
}

/** Renders a chemical formula with true subscripts, e.g. H2O becomes H₂O. */
export default function FormulaText({ formula, className }: FormulaTextProps) {
  const sections = formula.split('\u00b7');

  return (
    <span className={className}>
      {sections.map((section, sectionIndex) => {
        const leading = section.match(/^[0-9]+/)?.[0] ?? '';
        const body = section.slice(leading.length);
        const tokens = body.match(TOKEN_PATTERN) ?? [body];

        return (
          <Fragment key={`${section}-${sectionIndex}`}>
            {sectionIndex > 0 && <span className="mx-1 text-foreground-400">\u00b7</span>}
            {leading}
            {tokens.map((token, tokenIndex) =>
              /^[0-9\u2080-\u2089]+$/.test(token) ? (
                <sub key={`${token}-${tokenIndex}`} className="text-[0.7em] leading-none">
                  {token}
                </sub>
              ) : (
                <Fragment key={`${token}-${tokenIndex}`}>{token}</Fragment>
              )
            )}
          </Fragment>
        );
      })}
    </span>
  );
}