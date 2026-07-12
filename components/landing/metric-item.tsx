type MetricItemProps = {
  value: string;
  label: string;
  sublabel?: string;
};

export function MetricItem({ value, label, sublabel }: MetricItemProps) {
  return (
    <div className="text-center">
      <p className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl md:text-4xl">
        {value}
      </p>
      <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.1em] text-foreground sm:text-sm sm:tracking-[0.12em]">
        {label}
      </p>
      {sublabel ? (
        <p className="mt-0.5 text-[10px] font-medium text-muted sm:mt-1 sm:text-xs">{sublabel}</p>
      ) : null}
    </div>
  );
}
