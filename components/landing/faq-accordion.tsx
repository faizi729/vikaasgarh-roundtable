type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="mt-10 space-y-3 text-left">
      {items.map((faq) => (
        <details
          key={faq.question}
          className="group overflow-hidden rounded-2xl border border-border-dark bg-white/5 open:bg-white/10"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-heading text-base font-bold text-on-dark marker:content-none">
            <span>{faq.question}</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-dark text-lg font-normal text-secondary transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="border-t border-border-dark px-5 py-4 text-sm font-medium leading-relaxed text-on-dark-muted">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
