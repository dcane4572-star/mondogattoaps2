
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (error) {
  console.error("Errore critico di rendering:", error);
  rootElement.innerHTML = `<div style="padding: 40px; text-align: center; color: #ef4444; font-family: sans-serif;">
    <h2>Ops! Qualcosa è andato storto.</h2>
    <p>L'applicazione non è riuscita ad avviarsi correttamente. Controlla la console del browser per i dettagli.</p>
  </div>`;
}
