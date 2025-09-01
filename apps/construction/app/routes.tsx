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
    element: <ProjectCostEstimatorEdit />,
  },
  {
    path: '/project-cost-estimator',
    element: <ProjectCostEstimator />,
  },
  {
    path: '/edit',
    element: <ProjectCostEstimatorEdit />,
  },
  {
    path: '/recent-estimations',
    element: <RecentEstimations />,
  },
  {
    path: '/macroTable',
    element: <GloablMacroValueTable />,
  }
];

export const router = createBrowserRouter(routes);
