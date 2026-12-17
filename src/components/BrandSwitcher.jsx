import { Link } from "react-router-dom";
import { useBrand } from "../providers/BrandProvider";

export default function BrandSwitcher() {
  const { brand, locale } = useBrand();

  return (
    <div className="flex items-center gap-2 rounded-xl bg-black/5 p-1">
      <Link
        to={`/nawab/${locale}`}
        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold no-underline transition ${
          brand.id === "nawab"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-600 hover:bg-white/60"
        }`}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-800 text-xs font-black text-white">
          N
        </span>
        Nawab Tea
      </Link>

      <Link
        to={`/gear/${locale}`}
        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold no-underline transition ${
          brand.id === "gear"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-600 hover:bg-white/60"
        }`}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-xs font-black text-white">
          LG
        </span>
        Lahore Gear
      </Link>
    </div>
  );
}
