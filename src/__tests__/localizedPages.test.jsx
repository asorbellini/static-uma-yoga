import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '../i18n/index.js';
import LanguageSync from '../components/LanguageSync.jsx';
import Hero from '../components/Hero.jsx';
import FormazioniNVSummary from '../components/FormazioniNVSummary.jsx';
import ContactForm from '../components/ContactForm.jsx';
import PrivacyPolicy from '../pages/PrivacyPolicy.jsx';
import TermsOfService from '../pages/TermsOfService.jsx';

jest.mock('@hcaptcha/react-hcaptcha', () => ({ __esModule: true, default: () => null }));

const renderAt = (path, ui) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageSync />
      {ui}
    </MemoryRouter>
  );

describe('localized pages', () => {
  test('Italian hero keeps the original text and inline markup', () => {
    const { container } = renderAt('/', <Hero />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('BENVENUTI A UMĀ');
    expect(container.innerHTML).toContain(
      'Uno spazio in cui il <span class="italic">corpo</span> diventa un <span class="italic">percorso</span>'
    );
    expect(container.innerHTML).toContain('<span class="font-bold">oltre il sé</span>');
  });

  test('English hero is fully translated', () => {
    renderAt('/en', <Hero />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('WELCOME TO UMĀ');
    expect(screen.getByRole('button', { name: 'DISCOVER' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to the next section' })).toBeInTheDocument();
  });

  test('Italian privacy policy renders the original legal text', () => {
    const { container } = renderAt('/privacy-policy', <PrivacyPolicy />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'INFORMATIVA SULLA PRIVACY E SUI COOKIE - UMĀ YOGA PROJECT'
    );
    expect(screen.getByText('21 ottobre 2025')).toBeInTheDocument();
    expect(container.innerHTML).toContain('La presente Informativa sulla <b>Privacy e sui Cookie</b>');
    expect(screen.getByRole('link', { name: 'Sender.net Privacy Policy' })).toHaveAttribute(
      'href',
      'https://www.sender.net/privacy-policy/'
    );
  });

  test('Spanish privacy policy is translated with a localized date', () => {
    renderAt('/es/privacy-policy', <PrivacyPolicy />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('POLÍTICA DE PRIVACIDAD Y DE COOKIES');
    expect(screen.getByText('21 de octubre de 2025')).toBeInTheDocument();
  });

  test('English terms link to the localized privacy policy', () => {
    renderAt('/en/terms-of-service', <TermsOfService />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Terms and Conditions of Use');
    expect(screen.getByRole('link', { name: 'Privacy Policy and Cookie Policy' })).toHaveAttribute(
      'href',
      '/en/privacy-policy'
    );
  });

  test('trainings intro keeps the lineage link before the master name', () => {
    const { container } = renderAt('/formazioni-navakarana-vinyasa', <FormazioniNVSummary />);

    expect(container.innerHTML).toContain(
      'sulla visione del maestro <a href="https://navakarana.com/lineage/" target="_blank" rel="noopener noreferrer">Dario Calvaruso</a>'
    );
    expect(screen.getByText('Impara un metodo, non uno stile')).toBeInTheDocument();
  });

  test('Spanish contact form translates labels and consent links', () => {
    renderAt('/es/contatti', <ContactForm />);

    expect(screen.getByText('Apellidos')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Términos y Condiciones' })).toHaveAttribute('href', '/es/terms-of-service');
    expect(screen.getByRole('link', { name: 'Política de Privacidad' })).toHaveAttribute('href', '/es/privacy-policy');
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeInTheDocument();
  });
});
