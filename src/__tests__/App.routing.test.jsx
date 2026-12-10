import { render, screen } from '@testing-library/react';
import '../i18n/index.js';
import i18n from '../i18n/index.js';
import App from '../App.jsx';

// Pages are replaced by light stubs: this suite only checks route matching.
jest.mock('../pages/Home.jsx', () => ({ __esModule: true, default: () => 'Home page' }));
jest.mock('../pages/About.jsx', () => ({ __esModule: true, default: () => 'About page' }));
jest.mock('../pages/MemberDetail.jsx', () => ({ __esModule: true, default: () => 'Member page' }));
jest.mock('../pages/NavakaranaVinyasa.jsx', () => ({ __esModule: true, default: () => 'Navakarana page' }));
jest.mock('../pages/Anubhuti.jsx', () => ({ __esModule: true, default: () => 'Anubhuti page' }));
jest.mock('../pages/RetreateWorkshop.jsx', () => ({ __esModule: true, default: () => 'Retreats page' }));
jest.mock('../pages/ReWDetail.jsx', () => ({ __esModule: true, default: () => 'Event detail page' }));
jest.mock('../pages/ContactUs.jsx', () => ({ __esModule: true, default: () => 'Contact page' }));
jest.mock('../pages/Press.jsx', () => ({ __esModule: true, default: () => 'Press page' }));
jest.mock('../pages/Formazioni.jsx', () => ({ __esModule: true, default: () => 'Trainings page' }));
jest.mock('../pages/PrivacyPolicy.jsx', () => ({ __esModule: true, default: () => 'Privacy page' }));
jest.mock('../pages/TermsOfService.jsx', () => ({ __esModule: true, default: () => 'Terms page' }));
jest.mock('../pages/NotFound.jsx', () => ({ __esModule: true, default: () => 'Not found page' }));

const renderAt = (path) => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

describe('App routing', () => {
  test.each([
    ['/', 'Home page', 'it'],
    ['/chi-siamo', 'About page', 'it'],
    ['/retreat/some-event', 'Event detail page', 'it'],
    ['/en', 'Home page', 'en'],
    ['/en/chi-siamo', 'About page', 'en'],
    ['/es/retreat-e-workshop', 'Retreats page', 'es'],
    ['/en/chi-siamo/some-member', 'Member page', 'en'],
    ['/en/retreat/some-event', 'Event detail page', 'en'],
    ['/es/workshop/some-event', 'Event detail page', 'es'],
    ['/en/xyz/abc/def', 'Not found page', 'en'],
    ['/en/unknown', 'Not found page', 'en'],
    ['/a/b/c', 'Not found page', 'it'],
  ])('%s renders %s', async (path, expected, lang) => {
    renderAt(path);
    expect(await screen.findByText(expected)).toBeInTheDocument();
    expect(i18n.language).toBe(lang);
  });
});
