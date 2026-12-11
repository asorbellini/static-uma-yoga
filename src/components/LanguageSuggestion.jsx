import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getAlternatePath, getSuggestedLanguage, isAutomatedAgent } from "../i18n/languages.js";
import { DISMISSED_PREFERENCE, readLanguagePreference, saveLanguagePreference } from "../i18n/languagePreference.js";
import { useCurrentLanguage } from "../hooks/useLanguage.js";

/**
 * Discreet banner offering the visitor's browser language on Italian pages.
 * It never redirects: the visitor decides, and the choice is remembered.
 * Evaluated after mount only, so crawlers and the first render never see it.
 */
function LanguageSuggestion() {
  const { i18n } = useTranslation();
  const { pathname, search, hash } = useLocation();
  const currentLanguage = useCurrentLanguage();
  const [suggested, setSuggested] = useState(null);

  useEffect(() => {
    const nav = window.navigator || {};
    setSuggested(
      getSuggestedLanguage({
        currentLanguage,
        browserLanguages: nav.languages?.length ? nav.languages : [nav.language].filter(Boolean),
        storedPreference: readLanguagePreference(),
        isAutomated: isAutomatedAgent(nav.userAgent, nav.webdriver),
      })
    );
  }, [currentLanguage]);

  if (!suggested) return null;

  // The banner speaks the suggested language: that is the one the visitor reads.
  const t = i18n.getFixedT(suggested);
  const close = (preference) => {
    saveLanguagePreference(preference);
    setSuggested(null);
  };

  return (
    <div
      role="region"
      aria-label={t("languageSuggestion.label")}
      lang={suggested}
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-50 bg-claro text-oscuro border border-dorado rounded-lg shadow-lg p-4"
    >
      <p className="text-sm sm:text-base mb-3">{t("languageSuggestion.message")}</p>
      <div className="flex flex-wrap items-center gap-3">
        <Link
          to={getAlternatePath(`${pathname}${search}${hash}`, suggested)}
          hrefLang={suggested}
          onClick={() => close(suggested)}
          className="btn-primary textButton"
        >
          {t("languageSuggestion.switch")}
        </Link>
        <button
          type="button"
          onClick={() => close(DISMISSED_PREFERENCE)}
          className="text-sm underline underline-offset-4 text-oscuro/80 hover:text-oscuro"
        >
          {t("languageSuggestion.stay")}
        </button>
      </div>
    </div>
  );
}

export default LanguageSuggestion;
