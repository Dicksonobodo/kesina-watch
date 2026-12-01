import { cn } from "@/lib/cn";
import { Spinner } from "./Spinner";

const variants = {
  primary:
    "bg-signal text-ink-950 hover:bg-signal-dim shadow-[0_0_0_1px_rgb(217_164_65/.3),0_10px_30px_-12px_rgb(217_164_65/.5)] hover:shadow-[0_0_0_1px_rgb(217_164_65/.45),0_14px_38px_-12px_rgb(217_164_65/.65)]",
  light: "bg-mist-100 text-ink-950 hover:bg-white",
  ghost: "glass text-mist-100 hover:bg-white/[.08]",
  subtle: "text-mist-300 hover:bg-white/5 hover:text-mist-100",
  danger: "bg-live/10 text-live ring-1 ring-live/30 hover:bg-live/20",
};

const sizes = {
  sm: "h-9 gap-1.5 px-3.5 text-[13px]",
  md: "h-11 gap-2 px-5 text-sm",
  lg: "h-14 gap-2.5 px-7 text-[15px]",
  icon: "size-10",
};

/** The button look, for elements that aren't <button>s (a link that opens a new tab, say). */
export function buttonClasses({ variant = "primary", size = "md", className } = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center rounded-full font-semibold tracking-tight whitespace-nowrap",
    "transition-all duration-200 active:scale-[.97] disabled:pointer-events-none disabled:opacity-45",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({ variant = "primary", size = "md", loading = false, className, children, disabled, ...props }) {
  return (
    <button
      disabled={disabled || loading}
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
