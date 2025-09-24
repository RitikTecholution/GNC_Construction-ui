// For example, if you're writing your own simple config system:
import { lazy } from 'react';
import  DashboardPage  from './components/dashboard/dashboard';
import { createBrowserRouter, RouteObject } from 'react-router';
import React from 'react';


export const routes = [
  {
    path: '/',
    element: <DashboardPage />,
  },
  // {
  //   path: '/recent-estimations',
  //   element: lazy(() => import('../../construction/app/components/project-cost-estimator/project-cost-estimator')), // example lazy route
  // },
];

export const router = createBrowserRouter(routes,{basename: process.env?.VITE_CS_MODE_BASE_NAME ? `/${process.env.VITE_CS_MODE_BASE_NAME}` : ''});

// #For Local indepnedent testing uncomment below line and comment above line
// export const router = createBrowserRouter(routes,{basename: process.env?.VITE_CS_MODE_BASE_NAME ? `/${''}` : ''});

