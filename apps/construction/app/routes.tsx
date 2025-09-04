// For example, if you're writing your own simple config system:
import { createBrowserRouter, RouteObject } from 'react-router';
import App from './app';
import ProjectCostEstimator from './components/project-cost-estimator/project-cost-estimator';
import ProjectCostEstimatorEdit from './components/project-cost-estimator/edit/index';
import RecentEstimations from './components/project-cost-estimator/recent-cost-estimatior-list/recent-cost-estimatior-list';
const routes: RouteObject[] = [
  // {
  //   path: '/',
  //   element: <App />,
  // },
  {
    path: '/',
    element: <RecentEstimations />,
  },
  {
    path: '/project-cost-estimator',
    element: <ProjectCostEstimator />,
  },
  {
    path: '/edit/:id',
    element: <ProjectCostEstimatorEdit />,
  },
  {
    path: '/create',
    element: <ProjectCostEstimatorEdit />,
  },
  {
    path: '/recent-estimations',
    element: <RecentEstimations />,
  }
];

export const router = createBrowserRouter(routes);
