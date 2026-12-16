import { Link } from "react-router-dom";
import { useBrand } from "../providers/BrandProvider";

export default function BrandSwitcher() {
  const { brand, locale } = useBrand();

  return (
    <div className="flex items-center gap-1 rounded-xl bg-black/5 p-1">
      <Link
        to={`/nawab/${locale}`}
        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
          brand.id === "nawab"
            ? "bg-[var(--brand-primary)] text-white shadow"
            : "text-gray-700 hover:bg-white/60"
        }`}
      >
        ☕ Nawab Tea
      </Link>
      <Link
        to={`/gear/${locale}`}
        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
          brand.id === "gear"
            ? "bg-[var(--brand-primary)] text-white shadow"
            : "text-gray-700 hover:bg-white/60"
        }`}
      >
        🧭 Lahore Gear
      </Link>
    </div>
  );
}
