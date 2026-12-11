import { useState , useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Navakarana from "../assets/images/Navakarana/Navakarana.webp"
import { useRevealOnScroll } from "../hooks/useRevealHook.jsx"
import { useLocalizedPath } from "../hooks/useLanguage.js";

function NavakaranaSummary() {
    const { t } = useTranslation(["navakarana", "common"])
    const localizePath = useLocalizedPath()
    const [isVisible, setIsVisible] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const sectionRef = useRef(null)
    useEffect(() => {
        setIsMobile(window.innerWidth <= 768)
    }, [])
    useRevealOnScroll(sectionRef, {
        threshold: isMobile ? 0.1 : 0.5,
        rootMargin: isMobile ? '0px 0px -5% 0px' : '0px 0px -30% 0px',
        onReveal: () => setIsVisible(true)
        })
    return (
        <div className="bg-claro">
            <section ref={sectionRef} id="about-navakarana-vinyasa" className="min-h-dvh w-full px-4 bg-claro">
                <div className={`flex flex-col-reverse lg:flex-row px-2 md:px-12 gap-3 items-center transition-all duration-500 ease-in-out ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"}`}>
                    <div className="w-full lg:basis-2/5 lg:relative md:h-[60vh] pt-8 md:pt-0">
                        <img
                            src={Navakarana}
                            alt="Navakarana Vinyasa"
                            className={`w-full h-[50dvh] lg:h-full lg:absolute lg:-left-16 lg:top-0 rounded-3xl lg:rounded-none lg:rounded-br-[8rem] object-cover transition-all duration-[1000ms] ease-out ${
                            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                            }`}
                        />
                    </div>
                    <div className="w-full lg:basis-3/5 flex flex-col">
                        <h3 className="title text-oscuro text-center lg:text-left drop-shadow-none font-semibold tracking-wider uppercase py-2">
                            {t("whatIsTitle")}
                        </h3>
                        <p className="textDetail drop-shadow-none text-oscuro text-left pb-2">
                            {t("whatIsText")}
                        </p>
                        <div className="w-full flex justify-center">
                            <div className="btn-primary bg-[#581414] border-[#581414] hover:opacity-80 hover:border-[#581414] transition-all duration-500 ">
                                <a href={localizePath("/retreat-e-workshop")}>
                                    <button className="textButton font-semibold tracking-wide">{t("common:actions.seeEvents")}</button>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-start pt-4 px-2 md:px-12">
                    <h3 className="title text-oscuro text-center drop-shadow-none font-semibold tracking-wider uppercase py-2 md:w-[50vw]">
                        {t("whyTitle")}
                    </h3>
                    <p className="textDetail text-oscuro text-center drop-shadow-none py-2 lg:w-[50vw]">
                        {t("whyText")}
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-8 my-8 px-2 md:px-12 h-full justify-center text-center">
                    {t("pillars", { returnObjects: true }).map((pillar) => (
                        <div key={pillar.title} className="flex-1 border-2 rounded-t-2xl border-[#a33c3c]">
                            <div className="p-2 md:p-4">
                                <h2 className="font-serif text-lg md:text-xl font-bold text-[#581414]">{pillar.title}</h2>
                                <p className="text-oscuro text-base font-normal font-sans">{pillar.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col items-center justify-start px-2 md:px-12">
                    <h3 className="title text-[#581414] text-center drop-shadow-none font-semibold tracking-wider uppercase py-2 md:w-[50vw]">
                        Hṛdayam Krama Mālā
                    </h3>
                    {t("hrdayamParagraphs", { returnObjects: true }).map((paragraph, index) => (
                        <p key={index} className="textDetail text-oscuro font-normal font-sans text-center drop-shadow-none lg:max-w-5xl pb-2">
                            {paragraph}
                        </p>
                    ))}
                    <div className="flex items-center justify-start py-4">
                        <div className="btn-primary bg-[#581414] border-[#581414] hover:opacity-80 hover:border-[#581414] transition-all duration-500 ">
                            <a href={localizePath("/formazioni-navakarana-vinyasa")}>
                                <button className="textButton font-semibold tracking-wide uppercase">{t("trainingButton")}</button>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default NavakaranaSummary