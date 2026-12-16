import React from "react";
import ReactDOM from "react-dom/client";
import i18n from "./i18n";
import "./styles/index.css";
import App from "./app/App";

async function bootstrap() {
  const locale = window.location.pathname.split("/")[2];
  const initialLocale = ["en", "ar"].includes(locale) ? locale : "en";

  await i18n.changeLanguage(initialLocale);

  document.documentElement.lang = initialLocale;
  document.documentElement.dir = initialLocale === "ar" ? "rtl" : "ltr";

  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

bootstrap();
