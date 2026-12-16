import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useBrand } from "../providers/BrandProvider";

export default function Footer() {
  const { brand, locale } = useBrand();
  const { t } = useTranslation(brand.id);
  const isRTL = locale === "ar";
  const otherBrand = brand.id === "nawab" ? "gear" : "nawab";
  const otherBrandName = brand.id === "nawab" ? "Lahore Gear" : "Nawab Tea";

  return (
    <footer className="mt-10 border-t border-black/10 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-gray-500 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-extrabold text-gray-800">{brand.name}</p>
          <p className="mt-1">
            © 2026 {brand.name}. {t("footer.builtFor")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg border border-black/10 bg-gray-50 px-3 py-1.5 font-semibold text-gray-700">
            {t("footer.localeLabel")}: {locale.toUpperCase()} (
            {isRTL ? "RTL" : "LTR"})
          </span>
          <span className="rounded-lg border border-black/10 bg-gray-50 px-3 py-1.5 font-semibold text-gray-700">
            {t("footer.currencyLabel")}: {brand.currency}
          </span>
          <Link
            to={`/${otherBrand}/${locale}`}
            className="rounded-lg bg-[var(--brand-primary)] px-3 py-1.5 font-semibold text-white no-underline"
          >
            {isRTL
              ? `الانتقال إلى ${otherBrandName}`
              : `Switch to ${otherBrandName}`}
          </Link>
        </div>
      </div>
    </footer>
  );
}
