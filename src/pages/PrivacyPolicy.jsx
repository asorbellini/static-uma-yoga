import { useTranslation } from "react-i18next";
import RichText from "../i18n/RichText.jsx";
import { getTextDate } from "../constants/index.js";
import { useDateLocale } from "../hooks/useLanguage.js";

const LAST_UPDATED = "2025-10-21";

const BROWSER_LINKS = [
    { name: "Google Chrome", url: "https://support.google.com/chrome/answer/95647?hl=it" },
    { name: "Mozilla Firefox", url: "https://support.mozilla.org/it/kb/Eliminare%20i%20cookie" },
    { name: "Safari", url: "https://support.apple.com/it-it/guide/safari/sfri11471/mac" },
    { name: "Microsoft Edge", url: "https://support.microsoft.com/it-it/windows/gestire-i-cookie-in-microsoft-edge-visualizzare-consentire-bloccare-eliminare-e-usare-168dab11-0753-043d-7c16-ede5947fc64d" },
];

const SECTION_TITLE_CLASS = "textDetail font-medium text-black pt-2";

function PrivacyPolicy() {
  const { t } = useTranslation("legal");
  const dateLocale = useDateLocale();
  // Renders every item of a translated array as rich text (keys like "privacy.data.items.0").
  const richItems = (key) =>
    t(key, { returnObjects: true }).map((_, index) => (
      <li key={index}><RichText i18nKey={`legal:${key}.${index}`} /></li>
    ));

  return (
    <div className="bg-claro min-h-dvh w-full overflow-hidden relative text-black">
        <div className="absolute w-full h-20 bg-terracota/90"/>
        <div className="flex flex-col justify-start px-6 md:px-16 pt-20 pb-8">
            <h1 className="title py-2 text-center">{t("privacy.title")}</h1>
            <p className="textDetail text-start py-2"><span className="italic">{t("lastUpdated")} </span><b>{getTextDate(LAST_UPDATED, dateLocale)}</b></p>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.general.title")}</h2>
            <div className="font-normal">
                <p><RichText i18nKey="legal:privacy.general.body" /></p>
            </div>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.controllers.title")}</h2>
            <div className="font-normal">
                <p><RichText i18nKey="legal:privacy.controllers.body" /></p>
            </div>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.place.title")}</h2>
            <div className="font-normal">
                <p><RichText i18nKey="legal:privacy.place.body" /></p>
            </div>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.data.title")}</h2>
            <div className="font-normal">
                <p>{t("privacy.data.intro")}</p>
                <ul className="list-disc pl-4">
                    {richItems("privacy.data.items")}
                </ul>
                <p><b>{t("privacy.data.sourcesTitle")}</b></p>
                <ul className="list-disc pl-4">
                    {t("privacy.data.sources", { returnObjects: true }).map((source, index) => (
                        <li key={index}>{source}</li>
                    ))}
                </ul>
            </div>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.purposes.title")}</h2>
            <div className="font-normal">
                <p>{t("privacy.purposes.intro")}</p>
                <ul>
                    {richItems("privacy.purposes.items")}
                </ul>
                <p><b>{t("privacy.purposes.legalBasisTitle")}</b></p>
                <ul className="list-disc pl-4 italic">
                    {richItems("privacy.purposes.legalBases")}
                </ul>
                <p className="underline">{t("privacy.purposes.noSharing")}</p>
            </div>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.cookies.title")}</h2>
            <div className="font-normal">
                <p><RichText i18nKey="legal:privacy.cookies.intro" /></p>
                <ul className="list-disc pl-4">
                    {t("privacy.cookies.types", { returnObjects: true }).map((_, index) => (
                        <li key={index}>
                            <RichText
                                i18nKey={`legal:privacy.cookies.types.${index}`}
                                components={{
                                    senderLink: <a href="https://www.sender.net/privacy-policy/" alt="Sender Privacy policy" target="_blank" rel="noopener noreferrer" className="underline hover:text-terracota" />,
                                }}
                            />
                        </li>
                    ))}
                </ul>
                <p><RichText i18nKey="legal:privacy.cookies.management" /></p>
                <ul className="list-disc pl-4">
                    {BROWSER_LINKS.map((browser) => (
                        <li key={browser.name}><a href={browser.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-terracota">{browser.name}</a></li>
                    ))}
                </ul>
            </div>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.recipients.title")}</h2>
            <div className="font-normal">
                <p><RichText i18nKey="legal:privacy.recipients.body" /></p>
            </div>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.retention.title")}</h2>
            <div className="font-normal">
                <p><RichText i18nKey="legal:privacy.retention.body" /></p>
            </div>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.rights.title")}</h2>
            <div className="font-normal">
                <p><RichText i18nKey="legal:privacy.rights.intro" /></p>
                <ul className="list-disc pl-4 italic">
                    {t("privacy.rights.items", { returnObjects: true }).map((right, index) => (
                        <li key={index}>{right}</li>
                    ))}
                </ul>
                <p><RichText i18nKey="legal:privacy.rights.exercise" /></p>
            </div>
            <h2 className={SECTION_TITLE_CLASS}>{t("privacy.changes.title")}</h2>
            <div className="font-normal">
                <p><RichText i18nKey="legal:privacy.changes.body" /></p>
            </div>
        </div>
    </div>
  );
}

export  default PrivacyPolicy
