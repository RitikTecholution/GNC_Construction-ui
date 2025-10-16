// created this file for Lazy-load the bootstrap file to import in entry.client.tsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
// eslint-disable-next-line @nx/enforce-module-boundaries
import "../../../styles/tailwind.css";
import { PrimeProvider } from '@libs/ui';
import DynamicRouter from './routes';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { RoleInitializer } from './role-Initializer';

// Create a QueryClient instance
const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <PrimeProvider>
        <RoleInitializer>
          <DynamicRouter />
        </RoleInitializer>
      </PrimeProvider>
    </QueryClientProvider>
    <Toaster/>
  </React.StrictMode>
);