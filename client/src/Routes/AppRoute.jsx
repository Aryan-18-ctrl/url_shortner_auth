import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

import AuthLayout from "../Layout/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import MainLayout from "../Layout/MainLayout";
import DashBoard from "../pages/DashBoard";
import MainProtected from "../Layout/MainProtected";
import PublicProtected from "../Layout/PublicProtected";
import NotFound from "../components/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicProtected />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            index: true,
            element: <Login />,
          },
          {
            path: "register",
            element: <Register />,
          },
        ],
      },
    ],
  },

  {
    path: "/main",
    element: <MainProtected />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "dashboard",
            element: <DashBoard />,
          },
        ],
      },
    ],
  },
    {
    path: "*",
    element: <NotFound/>,
  },
]);

const AppRoute = () => {
  return <RouterProvider router={router} />;
};

export default AppRoute;

