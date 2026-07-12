export function AdminField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

export const adminInputClass =
  "rounded-xl border border-border px-4 py-2.5 text-sm outline-none transition focus:border-primary";

export const adminTextareaClass =
  "min-h-24 rounded-xl border border-border px-4 py-2.5 text-sm outline-none transition focus:border-primary";
