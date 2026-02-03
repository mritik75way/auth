import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";

import Login from "../pages/Login";
import RegisterPage from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPasswordPage from "../pages/ResetPassword";
import NotFoundPage from "../pages/NotFound";
import ProtectedRoute from "../components/ProtectedRoute";
import Dashboard from "../pages/Dashboard";
import { authLoader } from "../components/loaders/authLoader";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    loader: authLoader,
    children: [
      {
        children: [
          { path: "login", element: <Login /> },
          { path: "register", element: <RegisterPage /> },
          { path: "forgot-password", element: <ForgotPassword /> },
          { path: "reset-password/:token", element: <ResetPasswordPage /> },
        ],
      },

      {
        element: <ProtectedRoute />,
        children: [
          {
            children: [{ index: true, element: <Dashboard /> }],
          },
        ],
      },

      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
