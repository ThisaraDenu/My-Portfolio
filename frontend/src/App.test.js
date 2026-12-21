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

test('the navigation menu exposes the CV and closes with Escape', () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Open menu' });
  fireEvent.click(toggle);
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download', 'THISARA DENUWAN.pdf');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
});
