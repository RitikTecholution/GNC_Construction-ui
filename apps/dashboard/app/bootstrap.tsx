// created this file for Lazy-load the bootstrap file to import in entry.client.tsx

import { createRoot } from 'react-dom/client';
import { PrimeReactProvider } from 'primereact/api';
import App from './app';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';


const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <PrimeReactProvider value={{ ripple: true }}>
      <RouterProvider router={router} />
    </PrimeReactProvider>
  );
}