// Used only at build time (scripts/prerender.mjs) to turn each page into static HTML,
// so search engines and link previews see the full content without running JavaScript.
import { renderToString } from 'react-dom/server';
import HomePage from './pages/HomePage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';

export * as data from './data/site.js';

const pages = { home: HomePage, privacy: PrivacyPolicyPage };

export function render(name) {
  const Page = pages[name];
  return renderToString(<Page />);
}
