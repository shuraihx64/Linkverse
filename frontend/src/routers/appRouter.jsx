import LoginPage from "../pages/auth/LoginPage.jsx";
import SignupPage from "../pages/auth/SignupPage.jsx";
import VerifyEmailPage from "../pages/auth/VerifyEmailPage.jsx";
import NotificationsPage from "../pages/Notifications/NotificationsPage.jsx";
import ProfilePage from "../pages/Profile/ProfilePage.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ClientErrorPage from "../pages/ErrorPages/ClientErrorPage.jsx";
import HomePage from "../pages/Home/HomePage.jsx";

const AppRouter = () => {
  const router = createBrowserRouter([
    { index: true, Component: HomePage },
    {
      path: "/auth",
      children: [
        { path: "login", Component: LoginPage },
        { path: "signup", Component: SignupPage },
        { path: "signup/verify-email", Component: VerifyEmailPage },
      ],
    },
    { path: "/notifications", Component: NotificationsPage },
    { path: "/profile", Component: ProfilePage },
    { path: "*", Component: HomePage },
    { path: "*", errorElement: <ClientErrorPage /> },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRouter;
