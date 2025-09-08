import React from 'react';
// Use remote-only tailwind (no base) to avoid host CSS override
import "./styles/tailwind-remote.css";
import { PrimeProvider } from '@libs/ui';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
// import "tailwindcss/tailwind.css";

export default function RemoteProjectCostEstimatorApp(): JSX.Element {
  return (
    <PrimeProvider>
      <RouterProvider router={router} />
    </PrimeProvider>
  );
}


