import { useTranslation } from "react-i18next"
import HeroReW from "../components/HeroReW"
import NewsLetter from "../components/NewsLetter.jsx"
import { useRetreats } from "../hooks/useRetreats.js"
import { getTextDate } from "../constants/index.js"
import { BothFeets, Spiral } from "../components/Icons.jsx";
import { useLocalizedPath, useDateLocale } from "../hooks/useLanguage.js";

function ImageCardGlass({event}) {
    const { t } = useTranslation("events")
    const localizePath = useLocalizedPath()
    const dateLocale = useDateLocale()
  return (
    <div className="w-full h-full flex flex-col">
        {/* Mobile: imagen arriba, card debajo */}
        <div className="block sm:hidden shadow-lg shadow-verdeBosque rounded-2xl">
            <div className="block sm:hidden relative w-full h-[280px] rounded-t-2xl overflow-hidden">
                <img
                src={event?.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-70"
                />
                <img
                src={event?.image}
                alt={event?.title}
                className="relative w-full h-full object-contain"
                />
            </div>
            <div className="block sm:hidden w-full">
                <div className="bg-verdeBosque bg-opacity-80 backdrop-blur-xl rounded-b-2xl p-4 h-fit flex flex-col justify-between">
                    <div className="flex flex-col gap-1 justify-center">
                        <h2 className="title uppercase text-base leading-tight font-semibold text-white">{event?.title}</h2>
                        <p className="subtitle text-xs w-full text-left leading-normal text-white"><span className="font-bold mr-2">{t("card.dateLabel")}</span>
                            {event?.dateStart === event?.dateEnd
                                ? getTextDate(event?.dateStart, dateLocale)
                                : ` ${getTextDate(event?.dateStart, dateLocale)} - ${getTextDate(event.dateEnd, dateLocale)}`}
                        </p>
                        <p className="subtitle text-xs w-full text-left leading-normal text-white"><span className="font-bold mr-2">{t("card.placeLabel")}</span>
                            {event?.location?.place}, {event?.location?.city}, {event.location?.region}, {event.location?.country}
                        </p>
                        <p className="textDetail italic text-xs leading-relaxed line-clamp-3 flex-1 text-white">{event.subtitle}</p>
                        <div className="flex items-center justify-center">
                            <a href={localizePath(`/${event.type}/${event.slug}`)} alt={`To ${event.slug}`}>
                                <button className="btn-scopri textButton uppercase text-xs w-full sm:w-auto">
                                    {t("card.discover")}
                                </button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {/* Tablet: imagen y card lado a lado */}
        <div className="hidden sm:flex lg:hidden flex-col items-center rounded-2xl">
            <div className="relative w-full h-[280px] rounded-t-2xl overflow-hidden">
                <img
                    src={event?.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-70"
                />
                <img
                    src={event?.image}
                    alt={event?.title}
                    className="relative w-full h-full object-contain"
                />
            </div>
            <div className="w-full bg-verdeOliva bg-opacity-80 backdrop-blur-xl rounded-b-2xl p-4 flex flex-col justify-between">
                <div className="flex flex-col gap-2 flex-1">
                    <h2 className="title uppercase text-base leading-tight font-semibold text-white">{event?.title}</h2>
                    <p className="subtitle text-xs w-full text-left leading-normal text-white"><span className="font-bold mr-2">{t("card.dateLabel")}</span>
                        {event?.dateStart === event?.dateEnd
                        ? getTextDate(event?.dateStart, dateLocale)
                        : ` ${getTextDate(event?.dateStart, dateLocale)} - ${getTextDate(event.dateEnd, dateLocale)}`}
                    </p>
                    <p className="subtitle text-xs w-full text-left leading-normal text-white"><span className="font-bold mr-2">{t("card.placeLabel")}</span>
                        {event?.location?.place}, {event?.location?.city}, {event.location?.region}, {event.location?.country}
                    </p>
                    <p className="textDetail italic text-xs leading-relaxed line-clamp-4 flex-1 text-white">{event.smallDescription}</p>
                </div>
                <a 
                    href={localizePath(`/${event.type}/${event.slug}`)} alt={`To ${event.slug}`}
                    aria-label={t("card.discoverAbout", { title: event?.title })}
                    className="btn-scopri textButton uppercase text-xs mt-2">
                        {t("card.discover")}
                </a>
            </div>
        </div>
        {/* Desktop: imagen de fondo y card superpuesta */}
        <div className="hidden lg:block relative w-full min-h-[400px] max-h-[550px] aspect-video rounded-2xl shadow-lg group overflow-hidden">
            <div
                className="absolute inset-0 bg-center bg-cover scale-110 blur-2xl opacity-70 z-10"
                style={{ backgroundImage: `url(${event?.image})`}}
            />
            {/* Fondo principal en cover */}
            <div
                className="absolute inset-0 bg-center bg-contain bg-no-repeat transition-transform duration-300 group-hover:scale-105 z-20"
                style={{ backgroundImage: `url(${event?.image})`}}
            />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center h-full p-4 z-30">
                <div className="bg-verdeOliva bg-opacity-80 backdrop-blur-xl rounded-2xl p-6 lg:border shadow-2xl  max-w-2xl w-full mx-4">
                    <div className="flex flex-col gap-2 justify-start items-center text-start">
                        <h2 className="title uppercase text-lg leading-tight font-semibold text-white text-center">{event?.title}</h2>
                        <p className="subtitle w-full text-left leading-normal text-white text-base "><span className="font-bold mr-2">{t("card.dateLabel")}</span>
                            {event?.dateStart === event?.dateEnd
                            ? getTextDate(event?.dateStart, dateLocale)
                            : `${getTextDate(event?.dateStart, dateLocale)} - ${getTextDate(event.dateEnd, dateLocale)}`}
                        </p>
                        <p className="subtitle w-full text-left leading-normal text-white text-base "><span className="font-bold mr-2">{t("card.placeLabel")}</span>
                            {event?.location?.place}, {event?.location?.city}, {event.location?.region}, {event.location?.country}
                        </p>
                        <p className="textDetail italic text-base leading-relaxed line-clamp-5 text-white">{event.smallDescription}</p>
                        <div className="justify-center">
                            <a href={localizePath(`/${event.type}/${event.slug}`)} alt={`To ${event.slug}`}>
                                <button className="btn-scopri textButton uppercase text-base">
                                    {t("card.discover")}
                                </button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}


function RetreateWorkshop() {
    const { t } = useTranslation("events")
    const retreats = useRetreats()
    const orderedEvents = [...retreats].sort((a,b) => new Date(b.dateStart)- new Date(a.dateStart))
    const currentDate = new Date();
    const upcomingEvents = orderedEvents.filter(
        (event) => new Date(event.dateStart) > currentDate
    );
    const pastEvents = orderedEvents.filter(
        (event) => new Date(event.dateStart) < currentDate
    );
    return(
        <>
        <div className="min-h-dvh w-full">
            <HeroReW />
            <section id="uma-retreat" className="h-auto sm:h-fit w-full px-4 flex flex-col items-center bg-claro">
                <div className="px-2 md:px-12">
                    <div className="flex flex-col justify-center items-center space-y-2 max-w-7xl py-4 relative">
                            <span className="absolute -top-0 left-0 h-0.5 bg-terracota/50 w-full" />
                            {t("intro", { returnObjects: true }).map((paragraph, index) => (
                                <h3 key={index} className="subtitle text-lg lg:text-xl text-center italic">{paragraph}</h3>
                            ))}
                            <span className="absolute bottom-0 left-0 h-0.5 bg-terracota/50 w-full" />
                    </div>
                    <div className="w-full relative">
                            <h3 className="textTitleSection p-2 md:p-4">{t("upcoming")}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto">
                            {upcomingEvents.map(event => (
                                <div key={event.slug} className="w-full">
                                    <ImageCardGlass event={event} />
                                </div>))}
                        </div>
                    </div>
                </div>
                <div className="flex relative items-center justify-center w-full">
                    <a href="#eventi-passati" className="flex items-center justify-center">
                        <button type="button" className="animate-pulse">
                            <Spiral className="w-16 h-16" fillColor="#A66C5B"/>
                        </button>
                    </a>
                </div>
            </section>
            <section id="eventi-passati" className="w-full px-4 bg-claro pb-8">
                <div className="px-2 md:px-16 relative">
                    <h3  className="textTitleSection py-4">{t("past")}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto">
                        {pastEvents.map(event => (
                            <div key={event.slug} className="w-full">
                                <ImageCardGlass event={event} />
                            </div>))}
                    </div>
                </div>
            </section>
        </div>
        <NewsLetter />
        </>
    )
}

export default RetreateWorkshop