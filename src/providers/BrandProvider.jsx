import { createContext, useContext, useLayoutEffect } from "react";
import { Navigate, Outlet, useParams } from "react-router-dom";
import i18n from "../i18n";
import { getBrand } from "../brands";

const BrandContext = createContext(null);

export function useBrand() {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error("useBrand must be used inside BrandProvider");
  }
  return context;
}

function BrandProvider() {
  const { brand: brandId, locale } = useParams();
  const brand = getBrand(brandId);
  const isValidLocale = ["en", "ar"].includes(locale);

  useLayoutEffect(() => {
    if (!brand || !isValidLocale) return;

    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ar" ? "rtl" : "ltr";

    Object.entries(brand.theme).forEach(([key, value]) => {
      root.style.setProperty(`--brand-${key}`, value);
    });

    i18n.changeLanguage(locale);
  }, [brand, locale, isValidLocale]);

  if (!brand) {
    return <Navigate to="/gear/en" replace />;
  }

  if (!isValidLocale) {
    return <Navigate to={`/${brand.id}/${brand.defaultLocale}`} replace />;
  }

  return (
    <BrandContext.Provider value={{ brand, locale }}>
      <Outlet />
    </BrandContext.Provider>
  );
}

export default BrandProvider;
