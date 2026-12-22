import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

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

// jsdom has no native modal implementation. Chrome tests exercise focus and Escape.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
  HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); };
});

afterAll(() => {
  delete HTMLDialogElement.prototype.showModal;
  delete HTMLDialogElement.prototype.close;
});

async function renderPortfolio() {
  render(<App />);
  await screen.findByRole('contentinfo');
}

test('reveals the hero and About before mounting the rest of the portfolio', async () => {
  const intro = document.createElement('div');
  intro.id = 'intro';
  const exit = { cancel: jest.fn() };
  intro.animate = () => exit;
  document.body.appendChild(intro);
  const original = window.matchMedia;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  try {
    render(<App videos={{ classic: 'blob:classic', neon: 'blob:neon' }} />);
    const hero = screen.getByRole('region', { name: 'Thisara' });
    expect(hero.querySelector('video')).not.toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'About me' })).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'My Services' })).not.toBeInTheDocument();
    exit.onfinish();
    expect(intro).not.toBeInTheDocument();
    await screen.findByRole('contentinfo');
    expect(hero.querySelector('video')).toHaveAttribute('src', 'blob:classic');
    fireEvent.click(within(hero).getByRole('button', { name: 'Neon Mode' }));
    expect(hero.querySelector('video')).toHaveAttribute('src', 'blob:neon');
  } finally {
    window.matchMedia = original;
    intro.remove();
  }
});

test('suppresses the portfolio context menu in both modes', async () => {
  await renderPortfolio();
  const hero = within(screen.getByRole('region', { name: 'Thisara' }));
  expect(fireEvent.contextMenu(hero.getByRole('heading'), { button: 2 })).toBe(false);
  fireEvent.click(hero.getByRole('button', { name: 'Neon Mode' }));
  expect(fireEvent.contextMenu(screen.getByRole('contentinfo'), { button: 2 })).toBe(false);
});

test('keeps CampusFlow in Featured Works and out of the hero', async () => {
  await renderPortfolio();
  const hero = within(screen.getByRole('region', { name: 'Thisara' }));
  expect(hero.getByRole('link', { name: /view work/i })).toHaveAttribute('href', '#works');
  expect(screen.getByRole('heading', { name: 'Featured Works' }).closest('section')).toHaveAttribute('id', 'works');
  expect(hero.queryByText(/campus\s*flow/i)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Campus Flow' }));
  expect(screen.getByRole('link', { name: 'View live Campus Flow' }))
    .toHaveAttribute('href', 'https://campus-flow-opal.vercel.app/');
});

test('a Featured Works link selected during background loading scrolls to the mounted section', async () => {
  const originalUrl = window.location.href;
  const originalScroll = HTMLElement.prototype.scrollIntoView;
  const scroll = jest.fn();
  HTMLElement.prototype.scrollIntoView = scroll;
  try {
    window.history.replaceState(null, '', '#works');
    await renderPortfolio();
    expect(scroll.mock.instances).toContain(screen.getByRole('region', { name: 'Featured Works' }));
  } finally {
    window.history.replaceState(null, '', originalUrl);
    if (originalScroll) HTMLElement.prototype.scrollIntoView = originalScroll;
    else delete HTMLElement.prototype.scrollIntoView;
  }
});

test('Featured Works cycles in both directions and shares the selected theme with Services', async () => {
  await renderPortfolio();
  const works = screen.getByRole('region', { name: 'Featured Works' });
  const gallery = within(works);
  const next = gallery.getByRole('button', { name: 'Next project' });
  const previous = gallery.getByRole('button', { name: 'Previous project' });
  expect(gallery.getByRole('button', { name: 'Sliitizen' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(gallery.getByRole('button', { name: 'Start slideshow' }));
  expect(gallery.getByRole('button', { name: 'Pause slideshow' })).toBeVisible();
  fireEvent.click(previous);
  expect(gallery.getByRole('button', { name: 'Police360' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(next);
  expect(gallery.getByRole('button', { name: 'View Sliitizen details' })).toBeEnabled();
  fireEvent.keyDown(next, { key: 'ArrowDown' });
  expect(gallery.getByRole('button', { name: 'View Campus Flow details' })).toBeEnabled();
  expect(gallery.getByRole('button', { name: 'Start slideshow' })).toBeVisible();
  fireEvent.click(gallery.getByRole('button', { name: 'Switch to Neon mode' }));
  expect(works).toHaveClass('is-neon');
  expect(screen.getByRole('region', { name: 'My Services' })).toHaveClass('is-neon');
  expect(gallery.getByRole('button', { name: 'Campus Flow' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(gallery.getByRole('button', { name: 'Sliitizen' }));
  expect(gallery.getByRole('button', { name: 'View Sliitizen details' })).toBeEnabled();
});

test('Experience and Education keeps both branches and shares the portfolio theme', async () => {
  await renderPortfolio();
  const section = screen.getByRole('region', { name: 'Experience & Education' });
  const tree = within(section);
  const portrait = tree.getByRole('img', { name: 'Thisara' });
  expect(portrait.src).toMatch(/thisara-classic\.webp$/);
  const work = tree.getByRole('article', { name: 'Freelance Web Developer' });
  const education = tree.getByRole('article', { name: 'Software Engineering Undergraduate' });
  expect(work).toHaveTextContent('Self-Employed');
  expect(education).toHaveTextContent('SLIIT');
  expect(work).toHaveTextContent('Future projects');
  expect(education).toHaveTextContent('Future roles');
  fireEvent.click(tree.getByRole('button', { name: 'Switch to Neon mode' }));
  expect(portrait.src).toMatch(/thisara-neon\.webp$/);
  expect(work).toHaveTextContent('Future projects');
  expect(education).toHaveTextContent('Future roles');
  const works = screen.getByRole('region', { name: 'Featured Works' });
  expect(works).toHaveClass('is-neon');
  fireEvent.click(within(works).getByRole('button', { name: 'Switch to Classic mode' }));
  expect(section).not.toHaveClass('is-neon');
  expect(portrait.src).toMatch(/thisara-classic\.webp$/);
});

test('Get In Touch preserves the draft when changing modes and provides direct contact links', async () => {
  await renderPortfolio();
  const section = screen.getByRole('region', { name: 'Get In Touch' });
  const contact = within(section);
  const form = within(contact.getByRole('form', { name: 'Send a message' }));
  expect(contact.getByRole('link', { name: /gmail/i })).toHaveAttribute('href', 'mailto:Thissadenugoon@gmail.com');
  expect(contact.getByRole('link', { name: /\+94/ })).toHaveAttribute('href', 'tel:+94719532183');
  for (const field of ['Your name', 'Your email', 'Subject', 'Message']) {
    expect(form.getByRole('textbox', { name: field })).toBeRequired();
  }
  fireEvent.input(form.getByLabelText('Message'), { target: { value: 'Project question' } });
  fireEvent.click(contact.getByRole('button', { name: 'Switch to Neon mode' }));
  expect(section).toHaveClass('is-neon');
  expect(screen.getByRole('region', { name: 'Experience & Education' })).toHaveClass('is-neon');
  expect(form.getByLabelText('Message')).toHaveValue('Project question');
});

test('the closing scene and footer share the theme and link to real sections and profiles', async () => {
  await renderPortfolio();
  const scene = screen.getByRole('region', { name: /got a vision/i });
  const footer = within(screen.getByRole('contentinfo'));
  const links = within(footer.getByRole('navigation', { name: 'Footer' })).getAllByRole('link');
  expect(links.map(link => link.hash)).toEqual(['#Home', '#about', '#services', '#works', '#experience', '#contact']);
  for (const link of links) expect(document.querySelector(link.hash)).toBeInTheDocument();
  expect(within(scene).getByRole('link', { name: /book a call/i })).toHaveAttribute('href', '#contact');
  expect(footer.getByRole('link', { name: 'Back to top' })).toHaveAttribute('href', '#Home');
  expect(screen.queryByRole('button', { name: 'Back to top' })).not.toBeInTheDocument();
  for (const network of ['Facebook', 'LinkedIn', 'GitHub']) {
    const about = within(screen.getByRole('region', { name: 'About me' }));
    expect(footer.getByRole('link', { name: network }).href).toBe(about.getByRole('link', { name: network }).href);
  }
  expect(footer.queryByRole('link', { name: /Instagram|WhatsApp/ })).not.toBeInTheDocument();
  fireEvent.click(footer.getByRole('button', { name: 'Switch to Neon mode' }));
  expect(scene.closest('.portfolio-closing')).toHaveClass('is-neon');
  expect(screen.getByRole('region', { name: 'Get In Touch' })).toHaveClass('is-neon');
});

test('project details and the enlarged preview follow the selected work', async () => {
  await renderPortfolio();
  const works = within(screen.getByRole('region', { name: 'Featured Works' }));
  for (const name of ['Sliitizen', 'Campus Flow', 'Police360']) {
    fireEvent.click(works.getByRole('button', { name }));
    fireEvent.click(works.getByRole('button', { name: 'Project details' }));
    const details = within(screen.getByRole('dialog', { name }));
    expect(details.getByRole('heading', { name: 'Key highlights' })).toBeVisible();
    expect(details.getByRole('heading', { name: 'Tech stack' })).toBeVisible();
    expect(details.getByRole('link', { name: 'View live site' }).href)
      .toBe(works.getByRole('link', { name: 'View live ' + name }).href);
    const thumbnail = details.getByRole('img');
    fireEvent.click(details.getByRole('button', { name: /enlarge/i }));
    const preview = within(screen.getByRole('dialog', { name: name + ' preview' }));
    expect(preview.getByRole('img').src).toBe(thumbnail.src);
    fireEvent.click(preview.getByRole('button', { name: 'Close preview' }));
    fireEvent.click(details.getByRole('button', { name: 'Close details' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  }
});

test('the folded corner switches the hero, navigation and About portrait together', async () => {
  await renderPortfolio();
  const nav = screen.getByRole('navigation', { name: 'Main' });
  const hero = screen.getByRole('region', { name: 'Thisara' });
  const original = hero.querySelector('video').src;
  const about = screen.getByRole('region', { name: 'About me' });
  const portrait = within(about).getByRole('img', { name: 'Thisara Goonetilleke' });
  expect(portrait.src).toMatch(/thisara-classic\.webp$/);
  expect(about).toHaveTextContent('I am a results-driven Software Engineering undergraduate');
  expect(about).not.toHaveTextContent(/get in touch/i);

  fireEvent.click(within(hero).getByRole('button', { name: 'Neon Mode' }));
  expect(nav).toHaveClass('is-neon');
  const back = within(hero).getByRole('button', { name: 'Classic Mode' });
  expect(hero.querySelector('video').src).toMatch(/neon-head-turn\.mp4$/);
  expect(hero.querySelector('video').poster).toMatch(/neon-head-turn\.webp$/);
  expect(about).toHaveClass('is-neon');
  expect(portrait.src).toMatch(/thisara-neon\.webp$/);
  expect(about).toHaveTextContent('a fast-paced development team.');
  expect(about).not.toHaveTextContent(/get in touch/i);

  fireEvent.click(back);
  expect(nav).not.toHaveClass('is-neon');
  expect(within(hero).getByRole('button', { name: 'Neon Mode' })).toBeEnabled();
  expect(hero.querySelector('video').src).toBe(original);
  expect(about).not.toHaveClass('is-neon');
  expect(portrait.src).toMatch(/thisara-classic\.webp$/);
});

test('desktop and mobile navigation link to My Services and omit Skills', async () => {
  await renderPortfolio();
  const nav = screen.getByRole('navigation', { name: 'Main' });
  const services = screen.getByRole('region', { name: 'My Services' });
  expect(within(nav).getByRole('link', { name: 'My Services' })).toHaveAttribute('href', '#' + services.id);
  fireEvent.click(within(nav).getByRole('button', { name: 'Open menu' }));
  const menu = within(nav.querySelector('#portfolio-dropdown'));
  expect(menu.getByRole('link', { name: /services/i })).toHaveAttribute('href', '#' + services.id);
  expect(screen.queryByText(/^(professional )?skills$/i)).not.toBeInTheDocument();
  const footer = within(screen.getByRole('navigation', { name: 'Footer' }));
  expect(footer.getByRole('link', { name: 'My Services' })).toHaveAttribute('href', '#' + services.id);
});

test('the navigation menu exposes the CV and closes with Escape', async () => {
  await renderPortfolio();
  const toggle = screen.getByRole('button', { name: 'Open menu' });
  fireEvent.click(toggle);
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download', 'THISARA DENUWAN.pdf');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
});

test('Services switches artwork with the rest of the page and connects each object to a service', async () => {
  await renderPortfolio();
  const section = screen.getByRole('region', { name: 'My Services' });
  const services = within(section);
  const figure = section.querySelector('.services-figure');
  const orbit = section.querySelector('.service-art img');
  expect(figure.src).toMatch(/services-figure-classic\.webp$/);
  expect(orbit.src).toMatch(/services-orbit-classic\.webp$/);
  expect(services.getByRole('heading', { name: 'My Services' })).toBeVisible();
  expect(services.getByText('Click anywhere')).toBeInTheDocument();
  fireEvent.click(services.getByRole('button', { name: 'Switch to Neon mode' }));
  expect(figure.src).toMatch(/services-figure-neon\.webp$/);
  expect(services.queryByRole('article')).not.toBeInTheDocument();
  fireEvent.click(services.getByRole('button', { name: 'Switch to Classic mode' }));
  expect(figure.src).toMatch(/services-figure-classic\.webp$/);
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
  expect(figure.src).toMatch(/services-figure-neon\.webp$/);
  expect(orbit.src).toMatch(/services-orbit-neon\.webp$/);
  expect(screen.getByRole('region', { name: 'About me' })).toHaveClass('is-neon');
  expect(services.getByRole('button', { name: 'Backend API Development' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(services.getByRole('button', { name: /overview/i }));
  expect(services.queryByRole('article')).not.toBeInTheDocument();
  expect(services.getByText('Click anywhere')).toBeInTheDocument();
  expect(services.getByRole('button', { name: 'Switch to Classic mode' })).toBeVisible();
  fireEvent.click(services.getByRole('button', { name: /explore services/i }));
  expect(services.getByRole('heading', { name: 'Frontend Development' })).toBeInTheDocument();
});
