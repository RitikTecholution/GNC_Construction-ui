import React, { useEffect, useMemo, useState } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './app';
import ConstructionSchedularHome from './components/construction-schedular-home/construction-schedular-home';
import ConstructionSchedulerEdit from './components/construction-schedular-home/csEdit/csIndex'
// --- 1️⃣ Extract dynamic base path (like host app does)
const getBasePath = () => {
  const pathname = window.location.pathname;
  let baseName = '/';
  let match = pathname.match(/^\/mode\/([^/]+)\/submode\/([^/]+)/);

  if (match) {
    const mode = match[1];
    const submode = decodeURIComponent(match[2]);
    baseName = `/mode/${mode}/submode/${submode}`;
  } else {
    match = pathname.match(/^\/mode\/([^/]+)/);
    if (match) {
      const mode = match[1];
      baseName = `/mode/${mode}`;
    }
  }

  return baseName;
};

// --- 2️⃣ Define your routes
const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <ConstructionSchedularHome /> },
      { path: 'schedular', element: <ConstructionSchedularHome /> },
      { path: 'construction-schedular', element: <ConstructionSchedulerEdit /> },
    ],
  },
];

// --- 3️⃣ React to path changes from host
const DynamicRouter: React.FC = () => {
  const [basePath, setBasePath] = useState(getBasePath());
  // used to force rerender on in-base navigations (pushState/replaceState)
  const [locationNonce, setLocationNonce] = useState(0);

  // 👇 detect browser path changes triggered by host app
  useEffect(() => {
    const observer = () => {
      const newBase = getBasePath();
      setBasePath(newBase);
      // bump nonce to force RouterProvider to process the new location
      setLocationNonce((n) => n + 1);
    };

    // Listen for history changes (host router navigations)
    window.addEventListener('popstate', observer);
    window.addEventListener('pushstate', observer);
    window.addEventListener('replacestate', observer);

    // Also re-check on every URL change (polling fallback for MF)
    const interval = setInterval(() => {
      const newBase = getBasePath();
      if (newBase !== basePath) {
        setBasePath(newBase);
      }
    }, 300);

    return () => {
      window.removeEventListener('popstate', observer);
      window.removeEventListener('pushstate', observer);
      window.removeEventListener('replacestate', observer);
      clearInterval(interval);
    };
  }, [basePath]);

  // 🧠 recreate router when basePath changes
  const router = useMemo(
    () =>
      createBrowserRouter(routes, {
        basename: basePath,
      }),
    [basePath, locationNonce]
  );

  return <RouterProvider router={router} />;
};

export default DynamicRouter;