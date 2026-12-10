import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

// Pages are pre-rendered to HTML at build time: hydrate that HTML if it is there,
// otherwise (in `npm run dev`) render from scratch.
export default function mount(Page) {
  const root = document.getElementById('root');
  const app = <StrictMode><Page /></StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
