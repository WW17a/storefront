import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useBrand } from "../providers/BrandProvider";
import { useProducts, useToggleFavorite } from "../hooks/useProducts";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";

function Home() {
  const { brand, locale } = useBrand();

  const { t } = useTranslation(brand.id);
  const isRTL = locale === "ar";

  const { data, isPending, isError, error } = useProducts(brand.id);
  const toggleFavorite = useToggleFavorite(brand.id);

  const formatPrice = (price) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: brand.currency,
      maximumFractionDigits: brand.currency === "PKR" ? 0 : 2,
    }).format(price);

  return (
    <div className="min-h-screen bg-[var(--brand-background)] text-[var(--brand-text)]">
      <SEO
        title={
          locale === "ar"
            ? `${brand.name} | متجر إلكتروني`
            : `${brand.name} | Online Shopping Store`
        }
        description={
          locale === "ar"
            ? `اكتشف منتجات ${brand.name} وتسوق عبر الإنترنت.`
            : `Explore quality products from ${brand.name}. Shop online and discover our collection.`
        }
      />
      ;
      <Header />
      <main>
        <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8">
          <div className="grid overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm md:h-[400px] md:grid-cols-2">
            {" "}
            <div className="flex flex-col justify-center p-6 sm:p-8 md:p-12">
              <span className="mb-4 w-fit rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-900">
                ✨ {t("brand.heroBadge")}
              </span>

              <h1 className="text-2xl font-extrabold leading-tight text-gray-950 sm:text-3xl md:text-4xl">
                {t("brand.heroTitle")}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-gray-700">
                {t("brand.heroSubtitle")}
              </p>

              <Link
                to="#collection"
                className="mt-6 w-fit rounded-lg bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-semibold text-white no-underline"
              >
                {t("brand.heroCta")} {isRTL ? "←" : "→"}
              </Link>
            </div>
            <div
              className="relative flex min-h-[200px] items-center justify-center bg-[var(--brand-primary)] sm:min-h-[260px] md:h-full md:min-h-0"
              aria-hidden="true"
            >
              <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-3xl font-black tracking-widest text-white sm:h-36 sm:w-36 sm:text-4xl">
                {brand.id === "nawab" ? "NT" : "LG"}
              </div>
            </div>
          </div>
        </section>

        <section
          id="collection"
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10"
          aria-labelledby="collection-heading"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="collection-heading"
              className="text-xl font-extrabold text-gray-950 sm:text-2xl"
            >
              {t("brand.collectionTitle")}
            </h2>
            <span className="rounded-lg border border-black/10 bg-white px-2.5 py-1 text-[11px] text-gray-600">
              /{brand.id}/{locale}
            </span>
          </div>

          <div className="min-h-[820px] sm:min-h-[640px] lg:min-h-[420px]">
            {isPending && (
              <div
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                role="status"
                aria-label={t("actions.loading")}
              >
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex min-h-[420px] animate-pulse flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
                  >
                    <div className="h-52 w-full shrink-0 bg-gray-200" />
                    <div className="flex flex-1 flex-col space-y-3 p-5">
                      <div className="h-5 w-3/4 rounded bg-gray-200" />
                      <div className="h-3 w-full rounded bg-gray-200" />
                      <div className="h-3 w-2/3 rounded bg-gray-200" />
                      <div className="mt-auto h-9 rounded bg-gray-200" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {isError && (
              <p
                className="py-10 text-center text-sm text-red-700"
                role="alert"
              >
                {error?.message || "Error loading products"}
              </p>
            )}

            {data && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {data.items.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    brand={brand}
                    locale={locale}
                    priority={index === 0}
                    formatPrice={formatPrice}
                    onToggleFavorite={(productId, isFavorite) =>
                      toggleFavorite.mutate({ productId, isFavorite })
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
