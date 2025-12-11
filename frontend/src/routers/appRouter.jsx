import LoginPage from "../pages/auth/LoginPage.jsx";
import SignupPage from "../pages/auth/SignupPage.jsx";
import VerifyEmailPage from "../pages/auth/VerifyEmailPage.jsx";
import NotificationsPage from "../pages/Notifications/NotificationsPage.jsx";
import ProfilePage from "../pages/Profile/ProfilePage.jsx";
import { createBrowserRouter, redirect, RouterProvider } from "react-router-dom";
import ClientErrorPage from "../pages/ErrorPages/ClientErrorPage.jsx";
import HomePage from "../pages/Home/HomePage.jsx";
import backendUrl from "../utils/backendUrl.js";
import { useContext } from "react";
import { AuthContext } from "../contexts/authContext.jsx";
import { UserContext } from "../contexts/UserContext.jsx";

const AppRouter = () => {
  const { authUser, authDispatch } = useContext(AuthContext);
  const { setPostsToShow } = useContext(UserContext);
  const router = createBrowserRouter([
    {
      path: "/",
      children: [
        { index: true, Component: HomePage },
        { path: "notifications", Component: NotificationsPage },
        { path: "profile", Component: ProfilePage },
        {
          path: "*",
          loader: () => redirect("/"),
        },
      ],
      loader: async () => {
        if (authUser) return;
        const res = await fetch(`${backendUrl}/auth/user`, {
          method: "GET",
          credentials: "include",
        });
        if (!res.ok) throw redirect("/auth/login");
        const authData = await res.json();
        setPostsToShow(authData?.postsToShow);
        delete authData?.postsToShow;
        return authDispatch({ type: "login", payload: authData });
      },
    },
    {
      path: "auth",
      children: [
        { path: "login", Component: LoginPage },
        { path: "signup", Component: SignupPage },
        { path: "signup/verify-email", Component: VerifyEmailPage },
      ],
    },

    { path: "*", errorElement: <ClientErrorPage /> },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;

// const verifyUser = async () => {
//   if (authUser) return;
//   const res = await fetch(`${backendUrl}/auth/user`, {
//     method: "GET",
//     credentials: "include",
//   });
//   console.log(5);

//   if (!res.ok) throw redirect("/auth/login");
//   return await res.json();
// };
