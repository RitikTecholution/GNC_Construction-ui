// created this file for Lazy-load the bootstrap file to import in entry.client.tsx

import React from "react";
import ReactDOM from "react-dom/client";
// eslint-disable-next-line @nx/enforce-module-boundaries
import "../../../styles/tailwind.css";
import { PrimeProvider } from "@libs/ui";
import DynamicRouter from "./routes";

import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { RoleInitializer } from "./role-Initializer";
import { queryClient } from "./services/query-client";
import { toastConfig } from "./toast.config";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <PrimeProvider>
        <RoleInitializer>
          <DynamicRouter />
        </RoleInitializer>
      </PrimeProvider>
    </QueryClientProvider>
    <Toaster {...toastConfig} />
  </React.StrictMode>,
);
