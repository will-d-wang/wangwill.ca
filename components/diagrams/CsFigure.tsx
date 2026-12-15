import type { ReactNode } from "react";

export function CsFigure({
  eyebrow,
  title,
  blurb,
  titleId,
  descId,
  descText,
  viewBox,
  minWidth = 620,
  caption,
  children,
}: {
  eyebrow: string;
  title: string;
  blurb: string;
  titleId: string;
  descId: string;
  descText: string;
  viewBox: string;
  minWidth?: number;
  caption: string;
  children: ReactNode;
}) {
  const [, , vbWidth, vbHeight] = viewBox.split(" ").map(Number);
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">
          {eyebrow}
        </p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">{blurb}</p>
        <p className="mb-0 mt-2 flex items-center gap-1 text-xs text-slate-500 sm:hidden dark:text-neutral-400">
          <span aria-hidden="true">↔</span> Scroll sideways to see the full diagram
        </p>
      </div>
      {/* minWidth is kept below the docs content column's width (~700px) so the
          diagram never forces horizontal scroll at desktop widths; it stays
          above typical mobile widths so mobile keeps a readable, scrollable
          diagram instead of shrinking the labels past legibility. */}
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby={`${titleId} ${descId}`}
          className="mx-auto block h-auto max-w-full"
          style={{ minWidth, width: "100%" }}
          role="img"
          viewBox={viewBox}
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id={titleId}>{title}</title>
          <desc id={descId}>{descText}</desc>
          {/* Fixed light canvas: diagram-internal colors are authored for a
              light background and are not theme-aware, so give them one
              regardless of the surrounding page's light/dark theme. */}
          <rect x={0} y={0} width={vbWidth} height={vbHeight} fill="#f8fafc" />
          {children}
        </svg>
      </div>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}
