import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useBrand } from "../providers/BrandProvider";
import { useProduct } from "../hooks/useProducts";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SEO from "../components/SEO";

function ProductDetails() {
  const { brand, locale } = useBrand();
  const { productId } = useParams();
  const { t } = useTranslation(brand.id);
  const isRTL = locale === "ar";

  const {
    data: product,
    isPending,
    isError,
    error,
  } = useProduct(brand.id, productId);

  const formatPrice = (price) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: brand.currency,
      maximumFractionDigits: brand.currency === "PKR" ? 0 : 2,
    }).format(price);

  if (isPending) {
    return (
      <div className="min-h-screen bg-[var(--brand-background)]">
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-16 text-center text-sm text-gray-500 sm:px-6">
          {t("actions.loading")}
        </main>
        <Footer />
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="min-h-screen bg-[var(--brand-background)]">
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <p className="text-sm text-red-600">
            {error?.message || t("product.notFound")}
          </p>
          <Link
            to={`/${brand.id}/${locale}`}
            className="mt-4 inline-block rounded-lg bg-[var(--brand-primary)] px-4 py-2 text-xs font-semibold text-white no-underline"
          >
            {isRTL ? "→" : "←"} {t("navigation.backToStorefront")}
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isOut = product.stock === 0;

  return (
    <div className="min-h-screen bg-[var(--brand-background)] text-[var(--brand-text)]">
      <SEO
        title={`${product.name[locale]} | ${brand.name}`}
        description={product.description[locale]}
        image={product.image}
      />

      <Header />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
          <Link
            to={`/${brand.id}/${locale}`}
            className="font-bold text-gray-800 no-underline hover:underline"
          >
            {isRTL ? "→" : "←"} {t("navigation.backToStorefront")}
          </Link>

          <div className="flex items-center gap-1.5">
            <span>{brand.name}</span>
            <span>{isRTL ? "‹" : "›"}</span>
            <span>{t("brand.collectionTitle")}</span>
            <span>{isRTL ? "‹" : "›"}</span>
            <span className="font-semibold text-gray-800">
              {product.name[locale]}
            </span>
          </div>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm md:grid-cols-2">
          <div className="flex min-h-[260px] items-center justify-center bg-[var(--brand-primary)] p-6 sm:min-h-[360px] sm:p-8">
            <img
              src={product.image}
              alt={product.name[locale]}
              className="max-h-72 w-full rounded-xl object-cover sm:max-h-80"
              width="800"
              height="600"
              fetchPriority="high"
            />
          </div>

          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h1 className="text-xl font-extrabold leading-tight text-gray-950 sm:text-2xl">
                {product.name[locale]}
              </h1>
              <span className="text-lg font-extrabold text-[var(--brand-primary)] sm:text-xl">
                {formatPrice(product.price)}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              {product.description[locale]}
            </p>

            <span
              className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                isOut
                  ? "bg-gray-200 text-gray-600"
                  : "bg-orange-100 text-orange-800"
              }`}
            >
              {isOut
                ? t("product.outOfStock")
                : product.stock === 1
                  ? t("product.onlyOneLeft")
                  : t("product.unitsAvailable", { count: product.stock })}
            </span>

            <div className="mt-6 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
              <div className="rounded-xl bg-gray-100 p-3">
                <p className="text-gray-500">{t("product.batchDate")}</p>
                <p className="mt-1 font-bold text-gray-900">
                  February 10, 2026
                </p>
              </div>
              <div className="rounded-xl bg-gray-100 p-3">
                <p className="text-gray-500">{t("product.testedAt")}</p>
                <p className="mt-1 font-bold text-gray-900">
                  {brand.id === "nawab"
                    ? "Lahore & Assam Estates"
                    : "Deosai Plains (4,114m)"}
                </p>
              </div>
              <div className="rounded-xl bg-gray-100 p-3">
                <p className="text-gray-500">{t("product.rating")}</p>
                <p className="mt-1 font-bold text-gray-900">
                  ⭐ {product.rating}
                </p>
              </div>
            </div>

            <h2 className="mt-6 text-sm font-extrabold text-gray-900">
              {t("product.specsTitle")}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-gray-600">
              {t("product.specsBody")}
            </p>

            <div className="mt-7 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                disabled={isOut}
                className="flex-1 rounded-lg bg-[var(--brand-primary)] px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                {brand.addToLabel || t("product.addToCart")}
              </button>
              <button
                type="button"
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50"
              >
                ♡ {t("product.saveToWishlist")}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetails;
