import { useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { useCurrentLanguage } from "../hooks/useLanguage.js";

// Keeps i18next in sync with the language encoded in the URL.
// Layout effect: the language switches before the browser paints the new route.
export default function LanguageSync() {
  const lang = useCurrentLanguage();
  const { i18n } = useTranslation();

  useLayoutEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
  }, [i18n, lang]);

  return null;
}
