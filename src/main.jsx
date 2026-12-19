import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { subscribeToTheme } from './theme.js';
import './styles/themes.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/projects.css';
import './styles/about.css';

const browserThemeColor = document.createElement('meta');
browserThemeColor.name = 'theme-color';

function updateBrowserThemeColor() {
  browserThemeColor.content = getComputedStyle(document.documentElement)
    .getPropertyValue('--paper')
    .trim();
}

updateBrowserThemeColor();
document.head.append(browserThemeColor);
subscribeToTheme(updateBrowserThemeColor);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
