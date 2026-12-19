import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { getTheme, ORIGINAL_THEME, subscribeToTheme } from './theme.js';
import './styles/themes.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/projects.css';
import './styles/about.css';

const browserThemeColor = document.createElement('meta');
browserThemeColor.name = 'theme-color';
const favicon = document.querySelector('link[rel="icon"]');

function updateBrowserTheme() {
  browserThemeColor.content = getComputedStyle(document.documentElement)
    .getPropertyValue('--paper')
    .trim();
  favicon?.setAttribute(
    'href',
    getTheme() === ORIGINAL_THEME ? '/favicon-original.png' : '/favicon-night-signal.png',
  );
}

updateBrowserTheme();
document.head.append(browserThemeColor);
subscribeToTheme(updateBrowserTheme);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
