import { Link } from "react-router-dom";
import { useBrand } from "../providers/BrandProvider";

export default function LanguageSwitcher() {
  const { brand, locale } = useBrand();

  return (
    <div className="flex items-center overflow-hidden rounded-xl border border-black/10 bg-white">
      <Link
        to={`/${brand.id}/en`}
        className={`px-3 py-1.5 text-xs font-bold ${
          locale === "en"
            ? "bg-orange-500 text-white"
            : "text-gray-700 hover:bg-gray-50"
        }`}
      >
        EN
      </Link>
      <Link
        to={`/${brand.id}/ar`}
        className={`px-3 py-1.5 text-xs font-bold ${
          locale === "ar"
            ? "bg-orange-500 text-white"
            : "text-gray-700 hover:bg-gray-50"
        }`}
      >
        العربية
      </Link>
    </div>
  );
}
