// For example, if you're writing your own simple config system:
import { createBrowserRouter, RouteObject } from 'react-router';
import App from './app';
import ProjectCostEstimator from './components/project-cost-estimator/project-cost-estimator';
import ProjectCostEstimatorEdit from './components/project-cost-estimator/edit/index';
import RecentEstimations from './components/project-cost-estimator/recent-cost-estimatior-list/recent-cost-estimatior-list';
import { GloablMacroValueTable } from './components/project-cost-estimator/edit/global-macro-valueTable';
const routes: RouteObject[] = [
  // {
  //   path: '/',
  //   element: <App />,
  // },
  {
    path: '/',
    element: <App />, // This will now wraps all routes with RoleInitializer
    children: [
      {
        index: true,
        element: <RecentEstimations />,
      },
      {
        path: 'project-cost-estimator',
        element: <ProjectCostEstimator />,
      },
      {
        path: 'edit/:id',
        element: <ProjectCostEstimatorEdit />,
      },
      {
        path: 'create',
        element: <ProjectCostEstimatorEdit />,
      },
      {
        path: 'recent-estimations',
        element: <RecentEstimations />,
      },
      {
        path: 'macroTable',
        element: <GloablMacroValueTable />,
      },
    ],
  },
];
// console.log("Test",process.env?.VITE_CS_MODE_BASE_NAME);

export const router = createBrowserRouter(routes,{basename: process.env?.VITE_CS_MODE_BASE_NAME ? `/${process.env.VITE_CS_MODE_BASE_NAME}` : ''});

// #For Local indepnedent testing uncomment below line and comment above line
// export const router = createBrowserRouter(routes,{basename: process.env?.VITE_CS_MODE_BASE_NAME ? `/${''}` : ''});
