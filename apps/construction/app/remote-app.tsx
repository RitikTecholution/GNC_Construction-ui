import React from 'react';
// Use remote-only tailwind (no base) to avoid host CSS override
import "./styles/tailwind-remote.css";
import { PrimeProvider } from '@libs/ui';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
// import "tailwindcss/tailwind.css";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

export default function RemoteProjectCostEstimatorApp(): JSX.Element {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <PrimeProvider>
        <RouterProvider router={router} />
      </PrimeProvider>
      <Toaster/>
    </QueryClientProvider>
  );
}


