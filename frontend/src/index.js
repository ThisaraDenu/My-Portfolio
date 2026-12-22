import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { prepareIntro, startAtHero } from './intro';
import { BrowserRouter } from 'react-router-dom';

document.documentElement.classList.remove('dark');
localStorage.removeItem('theme');

const root = ReactDOM.createRoot(document.getElementById('root'));
const intro = document.getElementById('intro');
intro.addEventListener('contextmenu', event => event.preventDefault());
const meter = intro.querySelector('.intro-meter');
const value = meter.querySelector('.intro-value');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateProgress(percent) {
  meter.style.setProperty('--progress', percent / 100);
  meter.setAttribute('aria-valuenow', percent);
  value.textContent = percent + '%';
}

// Start once, outside React's development remounts.
async function start() {
  startAtHero();
  const videos = await prepareIntro(updateProgress, reducedMotion);
  root.render(
    <BrowserRouter>
      <React.StrictMode>
        <App videos={videos} />
      </React.StrictMode>
    </BrowserRouter>
  );
}

start();

