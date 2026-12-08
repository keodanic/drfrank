type Props = {
  className?: string;
};

/** Monograma tipográfico "FR" em Libre Baskerville, em moldura fina dourado fosco. */
export function MonogramFR({ className = "" }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-gold/65 bg-charcoal font-serif text-[15px] leading-none tracking-[0.04em] text-parchment ${className}`}
    >
      F<span className="text-gold">R</span>
    </span>
  );
}
