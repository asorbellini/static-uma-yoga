import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Suspense, lazy } from "react";
// import Classes from "./pages/Classes.jsx"
import Header from "./components/Header.jsx"
import ScrollToTopOnRouteChange from "./components/ScrollToTopOnRouteChange.jsx"
import { PageLoading } from "./components/LoadingFootPrints.jsx"
import Footer from "./components/Footer.jsx"
import { HelmetProvider } from "react-helmet-async";
import SEO from "./components/SEO.jsx";
import LanguageSync from "./components/LanguageSync.jsx";
import LanguageSuggestion from "./components/LanguageSuggestion.jsx";
import { ROUTE_PATHS } from "./routes/paths.js";
import { PREFIXED_LANGUAGES } from "./i18n/languages.js";

const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const MemberDetail = lazy(() => import("./pages/MemberDetail.jsx"));
const NavakaranaVinyasa = lazy(() => import("./pages/NavakaranaVinyasa.jsx"));
const Anubhuti = lazy(() => import("./pages/Anubhuti.jsx"));
const RetreateWorkshop = lazy(() => import("./pages/RetreateWorkshop.jsx"));
const ReW = lazy(() => import("./pages/ReWDetail.jsx"));
const ContactUs = lazy(() => import("./pages/ContactUs.jsx"));
const Press = lazy(() => import("./pages/Press.jsx"));
const FormazioniNavakaranaVinyasa = lazy(() => import("./pages/Formazioni.jsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.jsx"));
const TermsOfService = lazy(() => import("./pages/TermsOfService.jsx"))
const NotFound = lazy(() => import("./pages/NotFound.jsx"))

// Defined once, mounted for every language: unprefixed (Italian), /en and /es.
// The static "en"/"es" segments outrank the dynamic "/:type/:slug" route, so
// "/en/chi-siamo" renders About and "/en/retreat/<slug>" renders the event detail.
const PAGE_ROUTES = [
  { path: ROUTE_PATHS.about, element: <About /> },
  { path: ROUTE_PATHS.memberDetail, element: <MemberDetail /> },
  { path: ROUTE_PATHS.navakaranaVinyasa, element: <NavakaranaVinyasa /> },
  { path: ROUTE_PATHS.anubhuti, element: <Anubhuti /> },
  { path: ROUTE_PATHS.retreatsAndWorkshops, element: <RetreateWorkshop /> },
  { path: ROUTE_PATHS.eventDetail, element: <ReW /> },
  { path: ROUTE_PATHS.contact, element: <ContactUs /> },
  { path: ROUTE_PATHS.press, element: <Press /> },
  { path: ROUTE_PATHS.trainings, element: <FormazioniNavakaranaVinyasa /> },
  { path: ROUTE_PATHS.privacyPolicy, element: <PrivacyPolicy /> },
  { path: ROUTE_PATHS.termsOfService, element: <TermsOfService /> },
  { path: "*", element: <NotFound /> },
];

const renderPageRoutes = () => [
  <Route key="home" index element={<Home />} />,
  ...PAGE_ROUTES.map(({ path, element }) => (
    <Route key={path} path={path.replace(/^\//, "")} element={element} />
  )),
];

function App() {
  return (
    <HelmetProvider>
      <Router>
        <LanguageSync />
        <SEO />
        <ScrollToTopOnRouteChange />
        <Header />
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="/">{renderPageRoutes()}</Route>
            {PREFIXED_LANGUAGES.map((lang) => (
              <Route key={lang} path={lang}>{renderPageRoutes()}</Route>
            ))}
          </Routes>
        </Suspense>
        <Footer />
        <LanguageSuggestion />
      </Router>
    </HelmetProvider>
  )
}

export default App
