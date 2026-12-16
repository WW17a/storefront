import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function ProductCard({
  product,
  brand,
  locale,
  formatPrice,
  onToggleFavorite,
}) {
  const { t } = useTranslation(brand.id);
  const isOutOfStock = product.stock === 0;

  const stockText = isOutOfStock
    ? t("product.outOfStock")
    : product.stock === 1
      ? t("product.onlyOneLeft")
      : t("product.unitsAvailable", { count: product.stock });

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative h-52 bg-[var(--brand-primary)]">
        <picture>
          <source
            type="image/avif"
            srcSet={product.imageSrcSet?.avif}
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <source
            type="image/webp"
            srcSet={product.imageSrcSet?.webp}
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100">
            <img
              src={product.image}
              alt={product.name[locale]}
              width="800"
              height="600"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
        </picture>

        <button
          type="button"
          onClick={() => onToggleFavorite(product.id, !product.isFavorite)}
          aria-label={t("product.favorites")}
          className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow"
        >
          {product.isFavorite ? "❤️" : "🤍"}
        </button>

        <span className="absolute bottom-3 start-3 text-[10px] text-white/60">
          1200w
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-extrabold leading-snug text-gray-900">
            {product.name[locale]}
          </h3>
          <span className="shrink-0 text-sm font-extrabold text-[var(--brand-primary)]">
            {formatPrice(product.price)}
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-gray-600">
          {product.description[locale]}
        </p>

        <p
          className={`mt-3 text-xs font-semibold ${
            isOutOfStock ? "text-gray-400" : "text-orange-600"
          }`}
        >
          {stockText}
        </p>

        <div className="mt-4 flex gap-2 pt-2">
          <button
            type="button"
            disabled={isOutOfStock}
            className="flex-1 rounded-lg bg-[var(--brand-primary)] px-3 py-2 text-xs font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {brand.addToLabel || t("product.addToCart")}
          </button>
          <Link
            to={`/${brand.id}/${locale}/products/${product.id}`}
            className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-50"
          >
            {t("product.details")} {locale === "ar" ? "‹" : "›"}
          </Link>
        </div>
      </div>
    </article>
  );
}
