import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useBrand } from "../providers/BrandProvider";

const SITE_URL = "http://localhost:4173";
export default function SEO({ title, description, image, noIndex = false }) {
  const { brand, locale } = useBrand();
  const location = useLocation();

  const canonical = `${SITE_URL}${location.pathname}`;

  return (
    <Helmet>
      <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} />

      <title>{title}</title>
      <meta name="description" content={description} />

      <link rel="canonical" href={canonical} />

      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />

      {image && <meta property="og:image" content={image} />}
    </Helmet>
  );
}
