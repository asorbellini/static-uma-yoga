import { useTranslation } from "react-i18next";
import RichText from "../i18n/RichText.jsx";
import { getTextDate } from "../constants/index.js";
import { useLocalizedPath, useDateLocale } from "../hooks/useLanguage.js";

const LAST_UPDATED = "2025-10-21";

const SECTION_TITLE_CLASS = "textDetail font-medium text-black pt-2";

function TermsOfService() {
    const { t } = useTranslation("legal");
    const localizePath = useLocalizedPath()
    const dateLocale = useDateLocale()
    const list = (key) =>
        t(key, { returnObjects: true }).map((item, index) => <li key={index}>{item}</li>);

  return (
      <div className="bg-claro min-h-dvh w-full overflow-hidden relative text-black">
          <div className="absolute w-full h-20 bg-terracota/90"/>
          <div className="flex flex-col justify-start px-6 md:px-16 pt-20 pb-8">
              <h1 className="title py-2 text-center uppercase">{t("terms.title")}</h1>
              <p className="textDetail text-start py-2"><span className="italic">{t("lastUpdated")} </span><b>{getTextDate(LAST_UPDATED, dateLocale)}</b></p>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.general.title")}</h2>
              <div className="font-normal">
                  <p>
                    <RichText
                      i18nKey="legal:terms.general.body"
                      components={{
                        privacyLink: <a href={localizePath("/privacy-policy")} className="underline hover:text-terracota" target="_blank" rel="noopener noreferrer" />,
                      }}
                    />
                  </p>
              </div>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.purpose.title")}</h2>
              <div className="font-normal">
                  <p><RichText i18nKey="legal:terms.purpose.body" /></p>
              </div>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.access.title")}</h2>
              <div className="font-normal">
                <p><RichText i18nKey="legal:terms.access.body" /></p>
                <ul className="list-disc pl-4">
                  {list("terms.access.prohibited")}
                </ul>
                <p>{t("terms.access.suspension")}</p>
              </div>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.intellectualProperty.title")}</h2>
              <div className="font-normal">
                <p><RichText i18nKey="legal:terms.intellectualProperty.body" /></p>
              </div>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.forms.title")}</h2>
              <div className="font-normal">
                <p>
                  <RichText
                    i18nKey="legal:terms.forms.body"
                    components={{
                      privacyLink: <a href={localizePath("/privacy-policy")} target="_blank" rel="noopener noreferrer" className="underline" />,
                    }}
                  />
                </p>
              </div>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.externalLinks.title")}</h2>
              <div className="font-normal">
                <p><RichText i18nKey="legal:terms.externalLinks.body" /></p>
              </div>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.liability.title")}</h2>
              <div className="font-normal">
                <p><RichText i18nKey="legal:terms.liability.body" /></p>
                <ul className="list-disc pl-4">
                  {list("terms.liability.items")}
                </ul>
                <p className="underline">
                  {t("terms.liability.userResponsibility")}
                </p>
              </div>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.changes.title")}</h2>
              <div className="font-normal">
                <p><RichText i18nKey="legal:terms.changes.body" /></p>
              </div>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.law.title")}</h2>
              <div className="font-normal">
                <p><RichText i18nKey="legal:terms.law.body" /></p>
              </div>
              <h2 className={SECTION_TITLE_CLASS}>{t("terms.contact.title")}</h2>
              <div className="font-normal">
                <p><RichText i18nKey="legal:terms.contact.body" /></p>
              </div>
          </div>
      </div>
  );
}

export default TermsOfService
