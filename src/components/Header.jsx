import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useBrand } from "../providers/BrandProvider";

export default function Header() {
  const { brand, locale } = useBrand();
  const { t } = useTranslation(brand.id);
  const location = useLocation();

  const restPath = location.pathname.replace(/^\/[^/]+\/[^/]+/, "");

  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to={`/${brand.id}/${locale}`}
          className="flex items-center gap-3 no-underline"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-sm font-black tracking-wide text-white">
            {brand.id === "nawab" ? "NT" : "LG"}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-extrabold text-gray-900 sm:text-base">
              {brand.name}
            </p>
            <p className="text-[11px] text-gray-500">{t("brand.tagline")}</p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl bg-black/5 p-1">
            <Link
              to={`/nawab/${locale}${restPath}`}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold no-underline transition sm:px-3 sm:text-xs ${
                brand.id === "nawab"
                  ? "bg-[var(--brand-primary)] text-white shadow"
                  : "text-gray-700 hover:bg-white/70"
              }`}
            >
              <span className="mr-1 inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-800 text-[10px] font-black text-white">
                N
              </span>
              Nawab Tea
            </Link>
            <Link
              to={`/gear/${locale}${restPath}`}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold no-underline transition sm:px-3 sm:text-xs ${
                brand.id === "gear"
                  ? "bg-[var(--brand-primary)] text-white shadow"
                  : "text-gray-700 hover:bg-white/70"
              }`}
            >
              <span className="mr-1 inline-flex h-5 w-5 items-center justify-center rounded bg-slate-800 text-[10px] font-black text-white">
                LG
              </span>
              Lahore Gear
            </Link>
          </div>

          <div className="flex overflow-hidden rounded-xl border border-black/10 bg-white">
            <Link
              to={`/${brand.id}/en${restPath}`}
              className={`px-2.5 py-1.5 text-[11px] font-bold no-underline sm:px-3 sm:text-xs ${
                locale === "en"
                  ? "bg-orange-700 text-white"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              EN
            </Link>
            <Link
              to={`/${brand.id}/ar${restPath}`}
              className={`px-2.5 py-1.5 text-[11px] font-bold no-underline sm:px-3 sm:text-xs ${
                locale === "ar"
                  ? "bg-orange-700 text-white"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              العربية
            </Link>{" "}
          </div>

          <div className="hidden items-center gap-1 rounded-xl border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 sm:flex">
            🛒 {t("product.itemsInCart", { count: 0 })}
          </div>
        </div>
      </div>
    </header>
  );
}
