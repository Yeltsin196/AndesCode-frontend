import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import './styles/globals.css';
import ParticipaApp from './ParticipaApp';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ParticipaApp />
  </React.StrictMode>
);
