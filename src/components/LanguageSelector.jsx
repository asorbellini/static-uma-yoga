import { Fragment } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LANGUAGE_META, SUPPORTED_LANGUAGES, getAlternatePath } from "../i18n/languages.js";
import { useCurrentLanguage } from "../hooks/useLanguage.js";
import { saveLanguagePreference } from "../i18n/languagePreference.js";

/**
 * Text-based language switcher (IT · EN · ES). Each code links to the
 * equivalent path in that language, keeping search and hash.
 */
function LanguageSelector({ className = "", onSelect }) {
  const { t } = useTranslation();
  const { pathname, search, hash } = useLocation();
  const currentLang = useCurrentLanguage();
  const currentPath = `${pathname}${search}${hash}`;

  return (
    <div
      role="group"
      aria-label={t("languageSelector.label")}
      className={`flex items-center font-serif tracking-wider text-white ${className}`}
    >
      {SUPPORTED_LANGUAGES.map((lang, index) => {
        const isCurrent = lang === currentLang;
        return (
          <Fragment key={lang}>
            {index > 0 && <span aria-hidden="true" className="px-1 text-white/60">·</span>}
            <Link
              to={getAlternatePath(currentPath, lang)}
              hrefLang={lang}
              lang={lang}
              aria-label={LANGUAGE_META[lang].name}
              aria-current={isCurrent ? "true" : undefined}
              onClick={(event) => {
                saveLanguagePreference(lang);
                onSelect?.(event);
              }}
              className={`transition-colors duration-300 ${
                isCurrent ? "font-semibold text-white underline underline-offset-4 decoration-dorado" : "text-white/70 hover:text-white"
              }`}
            >
              {LANGUAGE_META[lang].label}
            </Link>
          </Fragment>
        );
      })}
    </div>
  );
}

export default LanguageSelector;
