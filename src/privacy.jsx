import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrivacyPolicyPage />
  </StrictMode>,
);
