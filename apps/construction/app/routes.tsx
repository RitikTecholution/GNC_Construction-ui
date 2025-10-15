import React, { useEffect, useMemo, useState } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './app';
import ProjectCostEstimator from './components/project-cost-estimator/project-cost-estimator';
import ProjectCostEstimatorEdit from './components/project-cost-estimator/edit';
import RecentEstimations from './components/project-cost-estimator/recent-cost-estimatior-list/recent-cost-estimatior-list';
import { GloablMacroValueTable } from './components/project-cost-estimator/edit/global-macro-valueTable';
import PceAccessDenied from './components/project-cost-estimator/edit/pce-access-denied';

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
      { index: true, element: <RecentEstimations /> },
      { path: 'project-cost-estimator', element: <ProjectCostEstimator /> },
      { path: 'edit/:id', element: <ProjectCostEstimatorEdit /> },
      { path: 'create', element: <ProjectCostEstimatorEdit /> },
      { path: 'recent-estimations', element: <RecentEstimations /> },
      { path: 'macroTable', element: <GloablMacroValueTable /> },
      {path: 'accessDenied', element:<PceAccessDenied />}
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
