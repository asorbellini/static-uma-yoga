import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import i18n from '../../i18n/index.js';
import Header from '../Header';
import LanguageSync from '../LanguageSync';

const renderHeader = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageSync />
      <Header />
    </MemoryRouter>
  );

describe('Header Component', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('it');
  });

  test('renders header with navigation', () => {
    renderHeader();

    expect(screen.getByRole('banner')).toBeInTheDocument();

    const navElements = screen.getAllByRole('navigation');
    expect(navElements.length).toBeGreaterThan(0);
  });

  test('renders navigation items', () => {
    renderHeader();

    expect(screen.getAllByText('Home').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Chi siamo').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Retreat e workshop').length).toBeGreaterThan(0);
  });

  test('mobile menu button has proper accessibility attributes', () => {
    renderHeader();

    const mobileButton = screen.getByRole('button', { name: /apri il menu/i });
    expect(mobileButton).toHaveAttribute('aria-label');
    expect(mobileButton).toHaveAttribute('aria-expanded');
    expect(mobileButton).toHaveAttribute('aria-controls');
  });

  test('language selector links to the equivalent path in each language', () => {
    renderHeader('/chi-siamo?ref=nav#team');

    const [desktopSelector] = screen.getAllByRole('group', { name: 'Seleziona la lingua' });
    const link = (name) => within(desktopSelector).getByRole('link', { name });

    expect(link('Italiano')).toHaveAttribute('href', '/chi-siamo?ref=nav#team');
    expect(link('English')).toHaveAttribute('href', '/en/chi-siamo?ref=nav#team');
    expect(link('Español')).toHaveAttribute('href', '/es/chi-siamo?ref=nav#team');
    expect(link('English')).toHaveAttribute('hreflang', 'en');
    expect(link('English')).toHaveAttribute('lang', 'en');
    expect(link('Italiano')).toHaveAttribute('aria-current', 'true');
    expect(link('English')).not.toHaveAttribute('aria-current');
  });

  test('under /en the nav shows English labels and prefixed links', () => {
    renderHeader('/en/chi-siamo');

    expect(screen.getAllByText('About us').length).toBeGreaterThan(0);
    expect(screen.queryByText('Chi siamo')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument();

    const [aboutLink] = screen.getAllByRole('link', { name: 'About us' });
    expect(aboutLink).toHaveAttribute('href', '/en/chi-siamo');

    const [desktopSelector] = screen.getAllByRole('group', { name: 'Select language' });
    expect(within(desktopSelector).getByRole('link', { name: 'Italiano' })).toHaveAttribute('href', '/chi-siamo');
  });
});
