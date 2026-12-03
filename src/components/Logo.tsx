/** Логотип Forge маской: цвет берётся из currentColor. */
export function Logo({ className = "w-32" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block aspect-[1476/551] bg-current ${className}`}
      style={{ mask: "url(/img/logo.png) center / contain no-repeat", WebkitMask: "url(/img/logo.png) center / contain no-repeat" }}
    />
  );
}
