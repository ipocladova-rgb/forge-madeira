/** Метка недостающих данных. Видна только при разработке; в продакшне не выводится ничего. */
export function Placeholder({ label }: { label: string }) {
  if (process.env.NODE_ENV === "production") return null;
  return <span className="ph-mark">ПЛЕЙСХОЛДЕР: {label}</span>;
}
