import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

jest.mock('./Components/GitHubProjects/GitHubProjects', () => () => null);

// Framer Motion observes the sections as they enter the viewport.
beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterAll(() => {
  delete window.IntersectionObserver;
});

test('keeps CampusFlow in Featured Works and out of the hero', () => {
  render(<App />);
  const hero = within(screen.getByRole('region', { name: 'Thisara' }));
  expect(hero.getByRole('link', { name: /view work/i })).toHaveAttribute('href', '#works');
  expect(screen.getByRole('heading', { name: 'Featured Works' }).closest('section')).toHaveAttribute('id', 'works');
  expect(hero.queryByText(/campus\s*flow/i)).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'View live Campus Flow' })).toBeInTheDocument();
});

test('the folded corner switches the hero and About portrait together in both modes', () => {
  render(<App />);
  const hero = screen.getByRole('region', { name: 'Thisara' });
  const original = hero.querySelector('video').src;
  const about = screen.getByRole('region', { name: 'About me' });
  const portrait = within(about).getByRole('img', { name: 'Thisara Goonetilleke' });
  expect(portrait.src).toMatch(/thisara-classic\.png$/);
  expect(about).toHaveTextContent('I am a results-driven Software Engineering undergraduate');
  expect(about).not.toHaveTextContent(/get in touch/i);

  fireEvent.click(within(hero).getByRole('button', { name: 'Neon Mode' }));
  const back = within(hero).getByRole('button', { name: 'Classic Mode' });
  expect(hero.querySelector('video').src).toMatch(/neon-head-turn\.mp4$/);
  expect(hero.querySelector('video').poster).toMatch(/neon-head-turn\.webp$/);
  expect(about).toHaveClass('is-neon');
  expect(portrait.src).toMatch(/thisara-neon\.png$/);
  expect(about).toHaveTextContent('a fast-paced development team.');
  expect(about).not.toHaveTextContent(/get in touch/i);

  fireEvent.click(back);
  expect(within(hero).getByRole('button', { name: 'Neon Mode' })).toBeEnabled();
  expect(hero.querySelector('video').src).toBe(original);
  expect(about).not.toHaveClass('is-neon');
  expect(portrait.src).toMatch(/thisara-classic\.png$/);
});

test('desktop and mobile navigation link to My Services and omit Skills', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main' });
  const services = screen.getByRole('region', { name: 'My Services' });
  expect(within(nav).getByRole('link', { name: 'My Services' })).toHaveAttribute('href', '#' + services.id);
  fireEvent.click(within(nav).getByRole('button', { name: 'Open menu' }));
  const menu = within(nav.querySelector('#portfolio-dropdown'));
  expect(menu.getByRole('link', { name: /services/i })).toHaveAttribute('href', '#' + services.id);
  expect(screen.queryByText(/^(professional )?skills$/i)).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'My Services' })).toBeInTheDocument();
});

test('the navigation menu exposes the CV and closes with Escape', () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Open menu' });
  fireEvent.click(toggle);
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download', 'THISARA DENUWAN.pdf');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
});

test('Services switches artwork with the rest of the page and connects each object to a service', () => {
  render(<App />);
  const section = screen.getByRole('region', { name: 'My Services' });
  const services = within(section);
  const figure = section.querySelector('.services-figure');
  const orbit = section.querySelector('.service-art img');
  expect(figure.src).toMatch(/services-figure-classic\.png$/);
  expect(orbit.src).toMatch(/services-orbit-classic\.png$/);
  expect(services.getByRole('heading', { name: 'My Services' })).toBeVisible();
  expect(services.getByText('Click anywhere')).toBeInTheDocument();
  fireEvent.click(services.getByRole('button', { name: 'Switch to Neon mode' }));
  expect(figure.src).toMatch(/services-figure-neon\.png$/);
  expect(services.queryByRole('article')).not.toBeInTheDocument();
  fireEvent.click(services.getByRole('button', { name: 'Switch to Classic mode' }));
  expect(figure.src).toMatch(/services-figure-classic\.png$/);
  expect(services.queryByRole('article')).not.toBeInTheDocument();

  fireEvent.click(services.getByRole('button', { name: /explore services/i }));
  expect(services.queryByText('Click anywhere')).not.toBeInTheDocument();
  expect(services.getByRole('heading', { name: 'Frontend Development' })).toBeInTheDocument();
  fireEvent.click(services.getByRole('button', { name: 'Next service' }));
  expect(services.getByRole('heading', { name: 'UI/UX Design' })).toBeInTheDocument();
  fireEvent.click(services.getByRole('button', { name: 'Inspect Backend API Development' }));
  expect(services.getByRole('heading', { name: 'Backend API Development' })).toBeInTheDocument();
  expect(services.getByRole('link', { name: /view work/i })).toHaveAttribute('href', '#works');

  fireEvent.click(services.getByRole('button', { name: 'Switch to Neon mode' }));
  expect(figure.src).toMatch(/services-figure-neon\.png$/);
  expect(orbit.src).toMatch(/services-orbit-neon\.png$/);
  expect(screen.getByRole('region', { name: 'About me' })).toHaveClass('is-neon');
  expect(services.getByRole('button', { name: 'Backend API Development' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(services.getByRole('button', { name: /overview/i }));
  expect(services.queryByRole('article')).not.toBeInTheDocument();
  expect(services.getByText('Click anywhere')).toBeInTheDocument();
  expect(services.getByRole('button', { name: 'Switch to Classic mode' })).toBeVisible();
  fireEvent.click(services.getByRole('button', { name: /explore services/i }));
  expect(services.getByRole('heading', { name: 'Frontend Development' })).toBeInTheDocument();
});
