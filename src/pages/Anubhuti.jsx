import { useState, useRef, useEffect } from "react"
import { useTranslation } from "react-i18next"
import HeroComponent from "../components/HeroComponent.jsx"
import imgAnubhuti from "../assets/images/Anubhuti/Anubhuti.webp"
import logoAnubhuti from "../assets/images/LogoAnubhuti.png"
import ToRetreateWorkshop from "../components/ToRetreateWorkshop.jsx"
import { useRevealOnScroll } from "../hooks/useRevealHook.jsx"
import { useMembers } from "../hooks/useMembers.js"
import HorizontalGallery from "../components/Gallery.jsx"
import an01400 from "../assets/images/Anubhuti/anub01400px.webp"
import an02400 from "../assets/images/Anubhuti/anub02400px.webp"
import an03400 from "../assets/images/Anubhuti/anub03400px.webp"
import an04400 from "../assets/images/Anubhuti/anub04400px.webp"
import an05400 from "../assets/images/Anubhuti/anub05400px.webp"
import an06400 from "../assets/images/Anubhuti/anub06400px.webp"
import an07400 from "../assets/images/Anubhuti/anub07400px.webp"
import an08400 from "../assets/images/Anubhuti/anub08400px.webp"
import an09400 from "../assets/images/Anubhuti/anub09400px.webp"
import an10400 from "../assets/images/Anubhuti/anub10400px.webp"
import an11400 from "../assets/images/Anubhuti/anub11400px.webp"


import an01full from "../assets/images/Anubhuti/anub1.webp"
import an02full from "../assets/images/Anubhuti/anub2.webp"
import an03full from "../assets/images/Anubhuti/anub3.webp"
import an04full from "../assets/images/Anubhuti/anub4.webp"
import an05full from "../assets/images/Anubhuti/anub5.webp"
import an06full from "../assets/images/Anubhuti/anub6.webp"
import an07full from "../assets/images/Anubhuti/anub7.webp"
import an08full from "../assets/images/Anubhuti/anub8.webp"
import an09full from "../assets/images/Anubhuti/anub9.webp"
import an10full from "../assets/images/Anubhuti/anub10.webp"
import an11full from "../assets/images/Anubhuti/anub11.webp"
import { useLocalizedPath } from "../hooks/useLanguage.js";


const AnubhutiImages = [
    {
        thumbnail: { src: an06400, width: 400, height: 600 },
        fullSize: { src: an06full, width: 3840, height: 5760 },
        alt: "Retreat",
        title: "Retreat",
    },
        {
        thumbnail: { src: an11400, width: 400, height: 600 },
        fullSize: { src: an11full, width: 3840, height: 5760 },
        alt: "Anubhuti practice 2",
        title: "Anubhuti practice 2",
    },
    {
        thumbnail: { src: an07400, width: 400, height: 600 },
        fullSize: { src: an07full, width: 3840, height: 5760 },
        alt: "Anubhuti",
        title: "Anubhuti",
    },
        {
        thumbnail: { src: an04400, width: 600, height: 400 },
        fullSize: { src: an04full, width: 5760, height: 3840 },
        alt: "Anubhuti pose",
        title: "Anubhuti Pose",
    },
    {
        thumbnail: { src: an09400, width: 400, height: 600 },
        fullSize: { src: an09full, width: 3840, height: 5760 },
        alt: "Tapas yoga retreat anubhuti",
        title: "Tapas yoga retreat anubhuti",
    },
    {
        thumbnail: { src: an02400, width: 600, height: 400 },
        fullSize: { src: an02full, width: 5760, height: 3840 },
        alt: "Anubhuti session",
        title: "Anubhuti Session",
    },
    {
        thumbnail: { src: an03400, width: 600, height: 400 },
        fullSize: { src: an03full, width: 5760, height: 3840 },
        alt: "Meditation",
        title: "Meditation",
    },
    {
        thumbnail: { src: an10400, width: 400, height: 600 },
        fullSize: { src: an10full, width: 3840, height: 5760 },
        alt: "Anubhuti practice",
        title: "Anubhuti practice",
    },
    {
        thumbnail: { src: an01400, width: 600, height: 400 },
        fullSize: { src: an01full, width: 5760, height: 3840 },
        alt: "Anubhuti practice",
        title: "Anubhuti Practice",
    },
    {
        thumbnail: { src: an05400, width: 600, height: 400 },
        fullSize: { src: an05full, width: 5760, height: 3840 },
        alt: "Anubhuti class",
        title: "Anubhuti Class",
    },
    {
        thumbnail: { src: an08400, width: 400, height: 600 },
        fullSize: { src: an08full, width: 3840, height: 5760 },
        alt: "Tapas retreat",
        title: "Tapas Retreat",
    },
]

const Proposte = ({info}) => {
    const { t } = useTranslation("anubhuti")
    return (
        <div className="w-full flex flex-col items-center justify-center text-oscuro">
            <h3 className="textTitleSection text-oscuro drop-shadow-none uppercase">{t("proposals.title")}</h3>
            <div
                className="overflow-hidden transition-all duration-500 ease-in-out opacity-100" >
                <div className="bg-transparent py-6 text-oscuro space-y-4">
                    <div className="flex flex-col lg:flex-col space-y-3">
                        {info?.books?.map((book) => (
                            <div className="pt-2 md:pt-4">
                                <div className="flex flex-col sm:flex-row justify-center items-center sm:items-start space-x-3">
                                    <div className="basis-1/4 justify-items-center">
                                        <div className="w-fit h-[40vh] overflow-hidden">
                                            <img src={`${book?.image?.url}`} alt={`${book?.image?.alt}`} loading="lazy" className="h-full md:h-auto lg:h-full aspect-auto rounded-3xl"/>
                                        </div>
                                    </div>
                                    <div className="basis-3/4">
                                        <h1 className="title uppercase text-oscuro pt-2 md:pt-0">{book?.title}</h1>
                                        <p className="textButton italic text-oscuro pt-1">{t("proposals.bookType", { type: book?.type })}</p>
                                        {book?.description?.map((p,index)=>(
                                            <p className="textDetail text-oscuro font-normal pt-1" key={index}>{p}</p>
                                        ))}
                                        <p className="textButton italic text-oscuro pt-1">{t("proposals.getItOn")}</p>
                                        <div className="flex flex-row justify-between w-fit space-x-2">
                                            {book?.links?.map((link, index)=> (
                                                <a key={index} href={`${link.url}`} alt={t("proposals.getItOnVia", { via: link.via })} target="_blank" rel="noopener noreferrer">
                                                    <img src={`${link.logo}`} alt= {`Logo ${link.via}`} className="w-10 h-10 rounded-full transition-all duration-300 hover:scale-110"/>
                                                </a>
                                            ))
                                        }
                                        </div>
                                    </div>
                                </div>    
                            </div>
                        ))}
                        {info?.podcast &&
                            <div>
                                <div className="flex flex-col sm:flex-row justify-center  items-center sm:items-start space-x-3">
                                    <div className="basis-1/4 justify-items-center">
                                        <div className="w-fit h-[40vh] sm:h-fit lg:h-[40vh]">
                                            <img src={`${info?.podcast?.image?.url}`} alt={`${info?.podcast?.images?.alt}`} className="h-full aspect-auto rounded-3xl"/>
                                        </div>
                                    </div>
                                    <div className="basis-3/4">
                                        <h1 className="title uppercase text-oscuro pt-2 md:pt-0">{info?.podcast?.title}</h1>
                                        <p className="textButton italic text-oscuro uppercase pt-1">{info?.podcast?.type}</p>
                                        <p className="textDetail text-oscuro drop-shadow-none font-normal pt-1">{info?.podcast?.description}</p>
                                        <p className="textButton italic text-oscuro drop-shadow-none pt-1">{t("proposals.listenOn")}</p>
                                        <div className="flex flex-row justify-between w-fit space-x-2">
                                            {info?.podcast?.links.map((link)=> (
                                                <a href={`${link?.url}`} alt={t("proposals.listenOnVia", { via: link?.via })} target="_blank" rel="noopener noreferrer">
                                                    <img src={`${link?.logo}`} alt= {`Logo ${link?.via}`} className="w-10 h-10 rounded-full transition-all duration-300 hover:scale-110"/>
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>    
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

function Anubhuti() {
    const { t } = useTranslation(["anubhuti", "common"])
    const localizePath = useLocalizedPath()
    const members = useMembers()
  const [isVisible, setIsVisible] = useState(false)
  const contentRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    setIsMobile(window.innerWidth <= 768)
  }, [])
  useRevealOnScroll(contentRef, {
        threshold: isMobile ? 0.1 : 0.3,
        rootMargin: isMobile ? '0px 0px -5% 0px' : '0px 0px -10% 0px',
        onReveal: () => setIsVisible(true)
    })
    return (
        <>
        <div className="min-h-dvh w-full bg-claro">
            <HeroComponent background="linear-gradient(45deg, #4A617A 0%, #93a4ab 50%, #4A617A 100%)" mainColor="#4A617A" logo={logoAnubhuti}  title="Anubhūti" anchor="#about-anubhuti"/>
            <section id="about-anubhuti" className="h-fit w-full px-4">
                <div ref={contentRef}  className={`flex flex-col-reverse lg:flex-row lg:pt-8 md:pt-0 px-2 sm:px-12 gap-3 items-center transition-all duration-[500ms] ease-out ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"}`}>
                    <div className="w-full flex flex-col lg:basis-2/5 lg:relative lg:h-[70dvh]">
                        <img
                            src={imgAnubhuti}
                            alt="Anubhuti"
                            className={`w-full h-[50dvh] lg:h-full lg:absolute lg:-left-16 lg:top-0 rounded-3xl lg:rounded-none lg:rounded-br-[8rem] object-cover transition-all duration-[1000ms] ease-out ${
                            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                            }`}
                        />
                    </div>
                    <div className="w-full lg:basis-3/5 flex flex-col">
                            <div >
                                <h3 className="title text-oscuro text-center lg:text-left drop-shadow-none font-semibold tracking-wider uppercase pb-2 pt-4">
                                    {t("whatIsTitle")}
                                </h3>
                                <p className="textDetail drop-shadow-none text-oscuro text-left pb-2">
                                    {t("whatIsText")}
                                </p>
                            </div>
                        <div className="w-full flex justify-center">
                                <div className="btn-primary bg-[#4A617A] border-[#4A617A] justify-center my-2 hover:opacity-80 hover:border-[#4A617A] transition-all duration-500 ">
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
                    <p className="textDetail text-oscuro text-center drop-shadow-none pb-2 lg:w-[50vw]">
                        {t("whyText")}
                    </p>
                </div>
                <div className="flex flex-col lg:flex-row gap-8 my-8 px-2 md:px-12 h-full justify-center text-center ">
                    {t("pillars", { returnObjects: true }).map((pillar) => (
                        <div key={pillar.title} className="flex-1 border-2 rounded-t-2xl border-[#4A617A]">
                            <div className="p-2 md:p-4">
                                <h2 className="font-serif text-lg md:text-xl font-bold text-[#4A617A]">{pillar.title}</h2>
                                <p className="text-oscuro text-base font-normal font-sans pt-2">{pillar.text}{pillar.closing && <> <p className="font-bold text-[#4A617A]">{pillar.closing}</p></>}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <div className="items-center justify-items-center mx-auto px-6 sm:px-16">
                <h3 className="textTitleSection py-4">GALLERY</h3>
                    <HorizontalGallery images={AnubhutiImages}/>
            </div>
            <section className="bg-claro px-6 md:px-16 py-8" id="proposte">
                <Proposte info={members[2]?.projects} />
            </section>
        </div>
        <ToRetreateWorkshop />
        </>
    );
    }

export default Anubhuti;