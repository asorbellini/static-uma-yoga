
import { useRef, useState, useCallback, useMemo } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useTranslation } from "react-i18next";
import RichText from "../i18n/RichText.jsx";
import { ComponentLoading } from "./LoadingFootPrints";
import { useLocalizedPath, useCurrentLanguage } from "../hooks/useLanguage.js";

export default function ContactForm() {
  const { t } = useTranslation("contact");
  const localizePath = useLocalizedPath();
  const language = useCurrentLanguage();
  const formRef = useRef(null);
  const [status, setStatus] = useState(null);
  const [submited, setSubmited] = useState(false);
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [hcaptchaToken, setHcaptchaToken] = useState(null);
  const [consent, setConsent] = useState(false);
  const [formDataState, setFormDataState] = useState({
        name: '',
        surname: '',
        subject: '',
        email: '',
        message: '',
    });
  const isFormValid = useMemo(() => {
        return Object.values(formDataState).every(value => value.trim() !== '') && consent
    }, [formDataState, consent]);

  const onVerify = useCallback((token) => {
      setHcaptchaToken(token);
  }, []);

  const onExpire = useCallback(() => {
    console.log("Captcha token scaduto. Riprovare.");
    setHcaptchaToken(null);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null)
    if (!isFormValid || !hcaptchaToken) {
        setLoading(false);
        const message = !isFormValid 
            ? (consent ? t("errors.required") : t("errors.consent"))
            : t("errors.captcha");
        setStatus({ ok: false, message: message });
        return;
      }

    try {
      const formData = new FormData(formRef.current);
      formData.append('access_key', "75601b01-e3e6-43db-b0fb-0f0f96088fd4");
      formData.append('PrivacyPolicyAccepted', consent ? 'true' : 'false');
      console.log("FormData", ...formData)
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      console.log(result)
    if (result.success) {
      setStatus({ ok: true, message: t("form.success") });
      setSubmited(true)
      setFormDataState({ name: '', surname: '', subject: '', email: '', message: '' });
      setTouched({});
    } else {
      setStatus({ ok: false, message: result.message || t("errors.sendFailed") });
    }
    } catch (error) {
        setStatus({ ok: false, message: t("errors.network") });
    } finally {
        setLoading(false);
        setHcaptchaToken(null);
    }
  }
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormDataState(prev => ({ ...prev, [name]: value }));
  };

  const inputClass = (name) => `bg-white/50 w-full border-b-2 p-2 rounded-lg transition-all duration-200 text-oscuro ${
      touched[name] && formDataState[name].trim() === '' ? "border-red-500 bg-red-200/30" : "border-transparent"
    }`

  return (
    <div className="w-full md:w-[80vw] max-w-3xl px-6 md:px-0 z-30">
        {status && (
          <p className={`bg-white text-sm mt-2 text-center ${status.ok ? "hidden" : "text-red-600"}`} role="alert" aria-live="polite">
            {status.message}
          </p>
        )}
        {submited && status?.ok 
        ? (
          <div className="bg-verdeBosque/80 backdrop-blur-xl text-center rounded-3xl py-10">
            <h2 className="text-2xl font-bold text-white">{t("form.receivedTitle")}</h2>
            <p className="text-white mt-2">{t("form.receivedText")}</p>
          </div>
          ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="w-full md:w-[80vw] max-w-3xl px-6 md:px-0">
                  <div className="flex flex-col md:flex-row py-0 md:py-2">
                      <div className="flex-1">
                          <label className="text-base md:text-lg font-light">{t("form.name")}</label>
                          <input type="text" name="name" required 
                            value={formDataState.name} onChange={handleChange} 
                            className={inputClass("name")}/>
                      </div>
                      <div className="flex-1 md:pl-4 py-4 md:py-0">
                          <label className="text-base md:text-lg font-light">{t("form.surname")}</label>
                          <input type="text" name="surname" required 
                            value={formDataState.surname} onChange={handleChange}
                            className={inputClass("surname")} />
                      </div>
                  </div>
                  <div className="py-2">
                    <label className="text-base md:text-lg font-light">{t("form.subject")}</label>
                    <input type="text" name="subject" required 
                      value={formDataState.subject} onChange={handleChange}
                      className={inputClass("subject")}/>
                  </div>
                  <div className="py-2">
                    <label className="text-base md:text-lg font-light">{t("form.email")}</label>
                    <input type="email" name="email" required 
                      value={formDataState.email} onChange={handleChange}
                      className={inputClass("email")}/>
                  </div>
                  <div className="py-2">
                    <label className="text-base md:text-lg font-light">{t("form.message")}</label>
                    <textarea name="message" required 
                        value={formDataState.message} onChange={handleChange} 
                        className={inputClass("message")} />
                  </div>
                  <HCaptcha
                  sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
                  reCaptchaCompat={false}
                  languageOverride={language}
                  onVerify={onVerify} 
                  onExpire={onExpire}
                  /> 
                  <label className="flex items-start gap-3 mt-4 text-sm">
                    <input 
                    type="checkbox"
                    name="PrivacyPolicyAccepted"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-gray-300" />
                      <span>
                        <RichText
                          i18nKey="contact:form.consent"
                          components={{
                            terms: <a href={localizePath("/terms-of-service")} className="underline hover:text-gray-300" target="_blank" />,
                            privacy: <a href={localizePath("/privacy-policy")} className="underline hover:text-gray-300" target="_blank" />,
                          }}
                        />
                      </span>
                  </label>
                  <button type="submit" className="btn-scopri border-2 border-claro text-white transition-all duration-500 uppercase my-4 disabled:cursor-not-allowed disabled:hover:none-effect" 
                  disabled={submited || !hcaptchaToken || !isFormValid}>
                    {loading ? t("form.sending") : t("form.send")}
                  </button>
                </form>)
      }
    </div>
  );
}
