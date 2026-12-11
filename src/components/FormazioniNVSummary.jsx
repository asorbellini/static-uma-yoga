import { Suspense, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useRevealOnScroll } from "../hooks/useRevealHook.jsx"
import RichText from "../i18n/RichText.jsx";
import FormazioneNV1 from "../assets/images/FormazioneNV1.webp";
import FormazioneNV2 from "../assets/images/FormazioneNV3.webp";
import FormazioneNV3 from "../assets/images/formazioneNV2.webp";
import FormazioneNV4 from "../assets/images/FormazioneNV4.webp";
import { Spiral, BothFeets, BodyHeart, Road, Wave } from "./Icons";

// Card texts live in src/locales/<lang>/trainings.json ("cards"); icons follow the same order.
const CARD_ICONS = ["Spiral", "BodyHeart", "Road", "BothFeets", "Spiral", "Road", "BodyHeart", "BothFeets"];

const ICON_MAP = {
    "Spiral": Spiral, 
    "BodyHeart": BodyHeart,
    "Road": Road,
    "BothFeets": BothFeets,
};

function CardInfo({ item, isExpanded, onExpandToggle, onMouseEnter, onMouseLeave }) {
    const IconComponent = ICON_MAP[item?.icon];

    const IconDiv = IconComponent ? (
        <div className="absolute inset-0 z-10 w-full h-full flex items-center justify-center opacity-10">
            <IconComponent className="w-48 h-48" fillColor="#b64c4c" />
        </div>
    ) : null;

    return (
        <div
            className="relative rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 ease-in-out cursor-pointer group"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onClick={onExpandToggle}
        >
                {IconDiv}
                <div className={`min-h-[200px] lg:min-h-full p-4 sm:p-5 lg:p-6 flex flex-col transition-all duration-500 justify-center`}>
                    <>
                        <h3 className="textTitleSection text-center tracking-wider text-[#581414] drop-shadow-md transition-all duration-500">{item.subtitle}</h3>
                        <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${
                                isExpanded ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
                            }`}
                        >
                            <p className="textDetail font-normal text-center text-oscuro leading-relaxed">{item.description.join(" ")}</p>
                        </div>
                    </>
                </div>
        </div>
    );
}

function FormazioniNVSummary() {
    const { t } = useTranslation(["trainings", "common"]);
    const description = t("cards", { returnObjects: true }).map((card, index) => ({ ...card, icon: CARD_ICONS[index] }));
    const [expandedIndex, setExpandedIndex] = useState(null);
    const [hoveredIndex, setHoveredIndex] = useState(null); 

    const handleCardClick = (i) => {
            setExpandedIndex(expandedIndex === i ? null : i);
    };

    const [isVisible, setIsVisible] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useRevealOnScroll(sectionRef, {
        threshold: isMobile ? 0.1 : 0.9,
        rootMargin: isMobile ? '0px 0px -5% 0px' : '0px 0px -30% 0px',
        onReveal: () => setIsVisible(true)
        })

    const renderLayoutBlock = (start, end, imageSrc, imageFirst = false) => {
        const cardData = Array.isArray(description) ? description.slice(start, end) : [];
        
        const cardBlock = (
            <div className="grid grid-cols-1" key={`cards-${start}`}>
                {cardData.map((item, localIndex) => {
                    const globalIndex = start + localIndex; 
                    
                    return (
                        <CardInfo
                            key={globalIndex}
                            item={item}
                            isExpanded={expandedIndex === globalIndex || hoveredIndex === globalIndex}
                            onExpandToggle={() => handleCardClick(globalIndex)}
                            onMouseEnter={() => setHoveredIndex(globalIndex)}    
                            onMouseLeave={() => setHoveredIndex(null)}
                        />
                    );
                })}
            </div>
        );

        const imageBlock = (
            <div key={`img-${start}`} className="relative rounded-lg overflow-hidden shadow-lg group">
                <div className="aspect-square w-full flex items-center justify-center z-0">
                    <Suspense fallback={t("common:loading.generic")}>
                        <img
                            src={imageSrc}
                            alt={t("decorativeImageAlt")}
                            className="w-full h-full object-cover object-center z-10"
                        />
                    </Suspense>
                </div>
            </div>
        );

        return imageFirst ? [imageBlock, cardBlock] : [cardBlock, imageBlock];
    };
    
    // 4. Estructura de Bloques
    const layoutBlocksMobile = [
        renderLayoutBlock(0, 2, FormazioneNV1, true), 
        renderLayoutBlock(2, 4, FormazioneNV2, true),  
        renderLayoutBlock(4, 6, FormazioneNV3, true), 
        renderLayoutBlock(6, 8, FormazioneNV4, true),  
    ];

    const layoutBlocksDesktop = [
        renderLayoutBlock(0, 2, FormazioneNV1, false), 
        renderLayoutBlock(2, 4, FormazioneNV2, true),  
        renderLayoutBlock(4, 6, FormazioneNV3, false), 
        renderLayoutBlock(6, 8, FormazioneNV4, true),  
    ];

    return(
        <div className="bg-claro">
            <section id="about-formazioni" className="w-full pt-4 sm:pt-16 px-4 bg-claro relative">
                <div className="flex flex-col items-center justify-center px-2 md:px-12 max-w-6xl mx-auto">
                    {t("intro", { returnObjects: true }).map((_, index) => (
                        <p key={index} className="textDetail font-normal text-oscuro text-center drop-shadow-none pb-2 leading-relaxed">
                            <RichText
                                i18nKey={`trainings:intro.${index}`}
                                components={{ lineage: <a href="https://navakarana.com/lineage/" target="_blank" rel="noopener noreferrer" /> }}
                            />
                        </p>
                    ))}
                </div>
                
                
                <div ref={sectionRef} className={`hidden sm:absolute md:top-0 inset-x-0 sm:flex justify-center items-center py-4 transition-all duration-500 ${isVisible ? "opacity-30 translate-y-0" : "opacity-0 translate-y-40"}`}>
                     <h3 className="textTitleSection text-[#581414] text-center drop-shadow-none font-semibold tracking-wider uppercase px-2">TRAIN</h3>
                        <h3 className="textTitleSection text-[#581414] text-center drop-shadow-none font-semibold tracking-wider uppercase hidden md:block px-2">&bull;</h3>
                        <h3 className="textTitleSection text-[#581414] text-center drop-shadow-none font-semibold tracking-wider uppercase px-2">TRANSFORM</h3>
                        <h3 className="textTitleSection text-[#581414] text-center drop-shadow-none font-semibold tracking-wider uppercase hidden md:block px-2">&bull;</h3>
                        <h3 className="textTitleSection text-[#581414] text-center drop-shadow-none font-semibold tracking-wider uppercase px-2">TEACH</h3>
                </div>
                
                {isMobile 
                    ? (layoutBlocksMobile.map((block, i) => (
                        <div 
                            key={i} 
                            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 pt-12 px-2 md:px-12 mx-auto max-w-7xl">
                            {block}
                        </div>
                    )))
                    : (layoutBlocksDesktop.map((block, i) => (
                        <div 
                            key={i} 
                            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 pt-12 px-2 md:px-12 mx-auto max-w-7xl">
                            {block}
                        </div>)))
                }
                
                
                <div className="flex flex-col items-center justify-center px-2 md:px-12 max-w-5xl mx-auto py-8">
                    <p className="title text-[#581414]  font-normal text-center drop-shadow-md pb-2">
                        <RichText i18nKey="trainings:closing" />
                    </p>
                </div>
                <div className="flex justify-center items-center pb-8">
                    <div className="btn-primary bg-[#581414] border-[#581414] hover:opacity-80 hover:border-[#581414] transition-all duration-500 justify-center">
                        <a href="https://navakarana.com/courses/alumnui-grounding-opening-april-2026-bologna/" target="_blank" rel="noopener noreferrer">
                            <button className="textButton">       
                                {t("common:actions.requestInfo")}
                            </button>
                        </a>
                    </div>
                </div>

            </section>
        </div>
    );
}

export default FormazioniNVSummary