import { useState, useEffect, useRef, Suspense} from "react"
import cosaFacciamo2 from "../assets/images/Cosafacciamo2.webp"
import members from "../data/members.json"
import galleryEntries from "../data/gallery.json"
import { BodyHeart, Road } from "./Icons.jsx"
import { useRevealOnScroll } from "../hooks/useRevealHook.jsx"
import HorizontalGallery from "./Gallery.jsx"
import {ComponentLoading} from "./LoadingFootPrints.jsx"
import DolomitiWellnessFestival from "../assets/images/Brands/dolomiti-wellness-festival.png"
import GiardinoDeiVisionari from "../assets/images/Brands/giardino-dei-visionari.png"
import KaleMana from "../assets/images/Brands/kalemana.png"
import LoYoga from "../assets/images/Brands/lo-yoga.png"
import Yoga from "../assets/images/Brands/yoga.png"
import NaturalStyle from "../assets/images/Brands/natural-style.png"
import StartsSystem from "../assets/images/Brands/stars-system.png"
import Wanderlust from "../assets/images/Brands/wanderlust.png"
import VanityFair from "../assets/images/Brands/vanityfair.png"
import Xmasters from "../assets/images/Brands/xmasters.png"


import ReviewsCarrousel from "./ReviewsCarrousel.jsx" 
import reviews from "../data/lastreviews.json"
import LogosCarrousel from "./LogosCarrousel.jsx"

// Gallery entries (order + alt texts) live in src/data/gallery.json.
// Each id "LRxx" resolves to LRxx400px.webp (thumbnail) and LRxxfull.webp (lightbox).
// Add new photos with: npm run photos:add -- <file-or-folder>
const lastRetreatsFiles = import.meta.glob("../assets/images/LastRetreats/*.webp", {
  eager: true,
  import: "default",
})

const resolveLastRetreatsFile = (fileName) =>
  lastRetreatsFiles[`../assets/images/LastRetreats/${fileName}`]

const LastRetreatsImages = galleryEntries.flatMap(({ id, alt }) => {
  const thumbnail = resolveLastRetreatsFile(`${id}400px.webp`)
  const fullSize = resolveLastRetreatsFile(`${id}full.webp`)
  if (!thumbnail || !fullSize) {
    console.warn(`[gallery] Missing image files for ${id}, entry skipped`)
    return []
  }
  return [{ thumbnail: { src: thumbnail }, fullSize: { src: fullSize }, alt }]
})

const Brands = [
    { name: "Dolomiti wellness festival", src: DolomitiWellnessFestival },
    { name: "Giardino dei visionari", src: GiardinoDeiVisionari },
    { name: "Kalemana", src: KaleMana },
    { name: "lo yoga", src: LoYoga },
    { name: "Yoga", src: Yoga },
    { name: "Natural Style", src: NaturalStyle },
    { name: "Starts System", src: StartsSystem },
    { name: "Wanderlust", src: Wanderlust },
    { name: "Vanity Fair", src: VanityFair },
    { name: "Xmasters", src: Xmasters },
]

function UmaSummary(){
    const [isVisibleChiSiamo, setIsVisibleChiSiamo] = useState(false)
    const [isVisibleCosaFacciamo, setIsVisibleCosaFacciamo] = useState(false)
    const [isMobile, setIsMobile] = useState(() => (typeof window !== "undefined") && window.innerWidth <= 768)

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth <= 768)
        window.addEventListener("resize", onResize)
        return () => window.removeEventListener("resize", onResize)
    }, [])
    const chiSiamoRef = useRef(null)
    const cosaFacciamoRef = useRef(null)
    useRevealOnScroll(chiSiamoRef, {
            threshold: isMobile ? 0.1 : 0.5,
            rootMargin: isMobile ? '0px 0px -5% 0px' : '-64px 0px -20% 0px',
            onReveal: () => setIsVisibleChiSiamo(true)
        })
    useRevealOnScroll(cosaFacciamoRef, {
          threshold: isMobile ? 0.1 : 0.5,
          rootMargin: isMobile ? '0px 0px -5% 0px' : '-64px 0px -20% 0px',
          onReveal: () => setIsVisibleCosaFacciamo(true)
      })
    
    return(
        <div>
            <section id="uma-summary" className="h-auto lg:h-fit flex items-start justify-center w-full px-4 bg-claro">
                <div className="px-2 md:px-12 relative" ref={chiSiamoRef} >
                    <h3 className="textTitleSection py-4">CHI SIAMO</h3>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                        {members.map((member, index) => (
                            <div className="flex-1 items-center justify-center transition-all duration-500 group" key={member.memberName}>
                                <a href={`/chi-siamo/${member.memberName}`}>
                                    <div className={`flex items-center justify-center transition-all duration-500 ease-in-out group-hover:scale-105  ${isVisibleChiSiamo ? "opacity-100 translate-y-0 " : "opacity-0 translate-y-10 "}`}>
                                        <img
                                        src={member.images?.src}
                                        alt={`Image ${member.Name}`}
                                        className={`h-[250px] sm:h-[60vh] w-[60vw] sm:w-fit aspect-[9/16] object-cover shadow-lg shadow-terracota rounded-full sm:rounded-none ${index === 0 ? "sm:rounded-bl-full" : index === 2 ? "sm:rounded-tr-full" : "sm:rounded-none"}`} />
                                    </div>
                                    <div className="sm:p-2">
                                        <h2 className="title text-center underline sm:no-underline group-hover:text-terracota transition-all py-2">{member.Name.split(" ")[0]}</h2>
                                    </div>
                                </a>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:flex sm:relative items-center justify-center w-full">
                      <a href="#cosa-facciamo">
                          <button type="button" className="flex items-center justify-center animate-pulse ">
                              <BodyHeart className="w-16 h-16" fillColor="#A66C5B"/>
                          </button>
                      </a>
                    </div>
                </div>
            </section>
            <section id="cosa-facciamo" className="h-auto lg:h-fit w-full flex flex-col items-start justify-center px-4 bg-claro ">
                <div className="px-2 md:px-12">
                    <h2 className="textTitleSection py-4">COSA FACCIAMO</h2>

                    <div ref={cosaFacciamoRef} className={`grid grid-cols-1 lg:grid-cols-4 gap-3 transition-all duration-500 ease-in-out ${isVisibleCosaFacciamo ? "opacity-100 translate-y-0 " : "opacity-0 translate-y-10 "}`}>
                        <div className="sm:col-span-1 flex flex-col justify-start items-center">
                            <div className="max-w-xl space-y-1">
                                <h3 className="title text-center">RETREAT E WORKSHOP</h3>
                                <p className="textDetail">
                                    Creiamo esperienze che nutrono corpo e coscienza: retreat immersivi, workshop tematici e percorsi che intrecciano filosofia, pratica fisica e introspezione.
                                </p>
                                <div className="flex justify-center items-center">
                                  <div className="btn-primary justify-center items-center mt-2">
                                      <a href="/retreat-e-workshop">
                                          <button className="textButton">
                                              SCOPRI TUTTI GLI EVENTI
                                          </button>
                                      </a>
                                  </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2 flex items-center justify-center">
                          <div className="w-full sm:w-[40vw] lg:w-full h-[40vh] sm:h-[50vh] lg:h-[60vh] flex items-center justify-center">
                              <img
                                  src={cosaFacciamo2}
                                  alt="Cosa Facciamo"
                                  loading="lazy"
                                  className="w-full h-full object-cover mx-auto
                                    rounded-tl-full rounded-br-full shadow-terracota shadow-lg"
                                  />
                          </div>
                        </div>
                        <div className="sm:col-span-1 flex flex-col justify-end items-center sm:items-end">
                            <div className="max-w-xl text-center space-y-1">
                                <h3 className="title">FORMAZIONI</h3>
                                <p className="textDetail center max-w-xl">
                                    La Formazione per insegnanti nel metodo Navakaraṇa guidata da Alba e Diletta, è un viaggio di trasformazione profonda: un percorso tecnico, esperienziale e iniziatico che unisce biomeccanica, respiro, ritmo e suono. 
                                </p>
                                <div className="flex justify-center items-center">
                                  <div className="btn-primary justify-center mt-2">
                                      <a href="/formazioni-navakarana-vinyasa">
                                          <button className="textButton">
                                              SCOPRI TUTTO SULLE FORMAZIONI
                                          </button>
                                      </a>
                                  </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="hidden sm:flex sm:relative items-center justify-center w-full">
                      <a href="#eventi-passati">
                          <button type="button" className="flex items-center justify-center animate-pulse">
                              <Road className="w-16 h-16" fillColor="#A66C5B"/>
                          </button>
                      </a>
                    </div>
                </div>
            </section>
            <section id="eventi-passati" className="h-auto lg:h-fit w-full items-center justify-center lg:justify-evenly bg-claro flex flex-row px-4 pb-8">
                <div className="px-2 md:px-12 overflow-hidden">
                    <h2 className="textTitleSection py-4">ULTIMI EVENTI</h2>
                        <Suspense fallback={<ComponentLoading />}>
                                <HorizontalGallery images={LastRetreatsImages}/>
                        </Suspense>
                    <h2 className="textTitleSection py-4">DICONO DI NOI</h2>
                    <ReviewsCarrousel reviews={reviews}/>
                    <h2 className="textTitleSection py-4">CHI CI HA SCELTO</h2>
                    <Suspense fallback={<ComponentLoading />}>
                      <LogosCarrousel logos={Brands} speed={40} pauseOnHover={true}/> 
                    </Suspense>
                </div>
            </section>
        </div>
    )
}

export default UmaSummary