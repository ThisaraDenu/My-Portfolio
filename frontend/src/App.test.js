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

test('the folded corner switches the hero video and returns to Classic Mode', () => {
  render(<App />);
  const hero = screen.getByRole('region', { name: 'Thisara' });
  const original = hero.querySelector('video').src;

  fireEvent.click(within(hero).getByRole('button', { name: 'Neon Mode' }));
  const back = within(hero).getByRole('button', { name: 'Classic Mode' });
  expect(hero.querySelector('video').src).toMatch(/neon-head-turn\.mp4$/);
  expect(hero.querySelector('video').poster).toMatch(/neon-head-turn\.webp$/);

  fireEvent.click(back);
  expect(within(hero).getByRole('button', { name: 'Neon Mode' })).toBeEnabled();
  expect(hero.querySelector('video').src).toBe(original);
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
