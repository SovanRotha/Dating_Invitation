import type { ComponentProps } from "react";

const styles = {
  primary: "bg-primary text-ink shadow-soft hover:bg-[#f3b6c8]",
  dark: "bg-ink text-white shadow-soft hover:bg-[#6b4a59]",
  quiet: "border border-rose bg-white/80 text-ink hover:bg-white",
} as const;

interface Props extends ComponentProps<"button"> { look?: keyof typeof styles }

export function Button({ look = "primary", className = "", type = "button", ...props }: Props) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-2.5 font-medium transition duration-200 active:scale-95 disabled:opacity-60 ${styles[look]} ${className}`}
      {...props}
    />
  );
}

/** A round button that shows only an icon, so the label is spoken instead. */
export function IconButton({ label, className = "", ...props }: ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button" aria-label={label} title={label}
      className={`grid size-11 shrink-0 place-items-center rounded-full bg-white/85 text-ink transition hover:bg-white active:scale-90 ${className}`}
      {...props}
    />
  );
}
