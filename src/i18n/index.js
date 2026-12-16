import i18n from "i18next";
import ICU from "i18next-icu";
import { initReactI18next } from "react-i18next";

import enCommon from "../locales/en/common.json";
import enGear from "../locales/en/gear.json";
import enNawab from "../locales/en/nawab.json";

import arCommon from "../locales/ar/common.json";
import arGear from "../locales/ar/gear.json";
import arNawab from "../locales/ar/nawab.json";

const resources = {
  en: {
    common: enCommon,
    gear: enGear,
    nawab: enNawab,
  },
  ar: {
    common: arCommon,
    gear: arGear,
    nawab: arNawab,
  },
};

i18n
  .use(ICU)
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",

    ns: ["common", "gear", "nawab"],
    defaultNS: "common",
    fallbackNS: "common",

    interpolation: {
      escapeValue: false,
    },

    returnNull: false,
  });

export default i18n;
