import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import i18n from "../../i18n/index.js";
import LanguageSuggestion from "../LanguageSuggestion.jsx";
import LanguageSync from "../LanguageSync.jsx";
import {
  detectPreferredLanguage,
  getSuggestedLanguage,
  isAutomatedAgent,
} from "../../i18n/languages.js";
import { DISMISSED_PREFERENCE, LANGUAGE_PREFERENCE_KEY } from "../../i18n/languagePreference.js";

describe("language detection helpers", () => {
  test("detectPreferredLanguage picks the first supported primary subtag", () => {
    expect(detectPreferredLanguage(["es-AR", "en-US"])).toBe("es");
    expect(detectPreferredLanguage(["de-DE", "EN-gb"])).toBe("en");
    expect(detectPreferredLanguage(["it-CH"])).toBe("it");
    expect(detectPreferredLanguage(["de", "fr"])).toBeNull();
    expect(detectPreferredLanguage([])).toBeNull();
  });

  test("isAutomatedAgent flags crawlers and webdriver", () => {
    expect(isAutomatedAgent("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe(true);
    expect(isAutomatedAgent("Mozilla/5.0 Chrome-Lighthouse")).toBe(true);
    expect(isAutomatedAgent("Mozilla/5.0 (Windows NT 10.0) Chrome/120", true)).toBe(true);
    expect(isAutomatedAgent("Mozilla/5.0 (Windows NT 10.0) Chrome/120", false)).toBe(false);
  });

  const base = { currentLanguage: "it", browserLanguages: ["es-ES"], storedPreference: null, isAutomated: false };

  test.each([
    ["suggests the browser language on Italian pages", {}, "es"],
    ["not on prefixed pages", { currentLanguage: "en" }, null],
    ["not after a stored choice", { storedPreference: "it" }, null],
    ["not after a dismissal", { storedPreference: DISMISSED_PREFERENCE }, null],
    ["not to bots", { isAutomated: true }, null],
    ["not for Italian browsers", { browserLanguages: ["it-IT", "es"] }, null],
    ["not for unsupported languages", { browserLanguages: ["de-DE"] }, null],
  ])("getSuggestedLanguage %s", (_, overrides, expected) => {
    expect(getSuggestedLanguage({ ...base, ...overrides })).toBe(expected);
  });
});

describe("<LanguageSuggestion />", () => {
  let store;
  const originalLocalStorage = window.localStorage;

  const setBrowserLanguages = (languages) =>
    Object.defineProperty(window.navigator, "languages", { configurable: true, get: () => languages });

  const LocationProbe = () => <span data-testid="location">{useLocation().pathname}</span>;

  const renderAt = (path) =>
    render(
      <MemoryRouter initialEntries={[path]}>
        <LanguageSync />
        <Routes>
          <Route path="*" element={<LocationProbe />} />
        </Routes>
        <LanguageSuggestion />
      </MemoryRouter>
    );

  beforeEach(() => {
    store = {};
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: {
        getItem: (key) => (key in store ? store[key] : null),
        setItem: (key, value) => {
          store[key] = String(value);
        },
        removeItem: (key) => delete store[key],
        clear: () => (store = {}),
      },
    });
    setBrowserLanguages(["es-ES", "es"]);
  });

  afterEach(async () => {
    Object.defineProperty(window, "localStorage", { configurable: true, value: originalLocalStorage });
    await i18n.changeLanguage("it");
  });

  test("offers Spanish on an Italian page, in Spanish", async () => {
    renderAt("/chi-siamo");
    const link = await screen.findByRole("link", { name: "Ver en español" });
    expect(link).toHaveAttribute("href", "/es/chi-siamo");
    expect(screen.getByText("Este sitio también está disponible en español.")).toBeInTheDocument();
  });

  test("switching navigates to the Spanish page and remembers the choice", async () => {
    renderAt("/contatti");
    fireEvent.click(await screen.findByRole("link", { name: "Ver en español" }));
    expect(screen.getByTestId("location")).toHaveTextContent("/es/contatti");
    expect(store[LANGUAGE_PREFERENCE_KEY]).toBe("es");
    expect(screen.queryByRole("link", { name: "Ver en español" })).not.toBeInTheDocument();
  });

  test("staying in Italian hides it and remembers the dismissal", async () => {
    renderAt("/");
    fireEvent.click(await screen.findByRole("button", { name: "Seguir en italiano" }));
    expect(screen.queryByText("Ver en español")).not.toBeInTheDocument();
    expect(store[LANGUAGE_PREFERENCE_KEY]).toBe(DISMISSED_PREFERENCE);
    expect(screen.getByTestId("location")).toHaveTextContent(/^\/$/);
  });

  test("is not shown again once a preference is stored", () => {
    store[LANGUAGE_PREFERENCE_KEY] = DISMISSED_PREFERENCE;
    renderAt("/");
    expect(screen.queryByText("Ver en español")).not.toBeInTheDocument();
  });

  test("is not shown on language-prefixed pages", () => {
    setBrowserLanguages(["es-ES"]);
    renderAt("/en/chi-siamo");
    expect(screen.queryByText("Ver en español")).not.toBeInTheDocument();
  });

  test("offers English to English browsers", async () => {
    setBrowserLanguages(["en-GB"]);
    renderAt("/");
    expect(await screen.findByRole("link", { name: "View in English" })).toHaveAttribute("href", "/en");
  });
});
