import { useState, useEffect, useCallback } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import UmaLogo from "./Logo.jsx";
import { MenuAndCloseIcon, InstagramIcon, WhatsAppIcon } from "./Icons.jsx";
import LanguageSelector from "./LanguageSelector.jsx";
import { useLocalizedPath } from "../hooks/useLanguage.js";

const useActiveSection = () => {
    const location = useLocation()
    const [activeSeccion, setActiveSeccion] = useState(null)
    useEffect(()=>{
      const path = location.pathname;
      const section = path || ''
      setActiveSeccion(section)
    }, [location])
    return activeSeccion
}


const navItems = [{'key':'nav.home', 'url':"/"},
  {'key':'nav.about', 'url':"/chi-siamo"},
  {'key':'nav.retreats', 'url':"/retreat-e-workshop"},
  {'key':'nav.navakarana', 'url':"/navakarana-vinyasa"},
  {'key':'nav.anubhuti', 'url':"/anubhuti"},
  {'key':'nav.trainings','url':"/formazioni-navakarana-vinyasa"},
  {'key':'nav.contact', 'url':"/contatti"}
]

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const activeSeccion = useActiveSection()
  const { t } = useTranslation()
  const localizePath = useLocalizedPath()
  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 30)
  }, [])

  useEffect(() => {
    let ticking = false
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", throttledScroll, { passive: true })
    return () => window.removeEventListener("scroll", throttledScroll)
  }, [handleScroll])

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-500 ease-in-out ${
        isScrolled ? "bg-terracota bg-opacity-40 backdrop-blur-3xl" : "bg-transparent py-2 md:py-3"
      }`}
    >
      <nav className="w-full mx-auto flex flex-row justify-between items-center px-2 md:px-4">
        {/* Logo */}
        <div className="z-50">
          <NavLink to={localizePath("/")}>
              <UmaLogo classname="w-12 h-12 md:w-16 md:h-16"/>
          </NavLink>
        </div>

        {/* Desktop Navigation Menu */}
        <ul className="hidden md:flex md:flex-row md:text-center md:items-center z-50">
          {navItems.map((item, index) => (
            <li key={index} className="md:px-2 lg:px-4">
              <NavLink
                to={localizePath(item.url)}
                className="md:text-xs lg:text-sm font-serif tracking-wider text-white uppercase transition-colors duration-300 relative group"
              >
                {t(item.key)}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full ${activeSeccion === localizePath(item.url) ? "w-full": ""}`} />
              </NavLink>
            </li>
          ))}
          <li className="md:pl-2 lg:pl-4 md:text-xs lg:text-sm">
            <LanguageSelector />
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2 z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? t("header.closeMenu") : t("header.openMenu")}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <MenuAndCloseIcon isMobileMenuOpen={isMobileMenuOpen} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-all duration-300 ease-in-out z-50 backdrop-blur-3xl border-t border-white/50 ${
          isMobileMenuOpen ? "min-h-screen opacity-100 visible" : "max-h-0 opacity-0 invisible"
        }`}
        role="navigation"
        aria-label={t("header.mobileMenu")}
      >
        <ul className="w-full px-4 z-40">
          {navItems.map((item, index) => (
            <li key={index} className="py-2  z-50">
              <NavLink
                to={localizePath(item.url)}
                className="relative inline-block text-base font-serif tracking-wide text-white transition-colors duration-300 py-2 uppercase"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t(item.key)}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 ${(isMobileMenuOpen && activeSeccion === localizePath(item.url)) ? "w-full": ""}`} />
              </NavLink>
            </li>
          ))}
          <li className="py-4 text-base z-50">
            <LanguageSelector onSelect={() => setIsMobileMenuOpen(false)} />
          </li>
        </ul>
        <div className="fixed bottom-[20%] left-1/2 -translate-x-1/2 w-full flex flex-col items-center text-center">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider h-6 flex items-center mb-2 ">
              {t("header.followUsOn")}
            </h3>
            <div className="flex justify-center space-x-2">
              <a
                href="https://www.instagram.com/uma.retreats/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("social.instagram")}
                className="group p-2 rounded-full bg-terracota flex items-center justify-center z-50"
              >
                <InstagramIcon fillColor="#ffffff"/>
              </a>
              <a
                href="https://whatsapp.com/channel/0029Vb9vXMHBvvsZAz9TUt1u"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("social.whatsapp")}
                className="group p-2 rounded-full bg-terracota flex items-center justify-center z-50"
              >
                <WhatsAppIcon fillColor="#ffffff"/>
              </a>
            </div>
          </div>
      </div>
    </header>
  )
}

export default Header
