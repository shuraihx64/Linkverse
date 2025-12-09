import { useQuery } from "@tanstack/react-query";
import { useContext, useEffect, useCallback, memo } from "react";
import { UserContext } from "./contexts/UserContext.jsx";
import { AuthContext } from "./contexts/AuthContext.jsx";
import backendUrl from "./utils/backendUrl.js";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import HomePage from "./pages/Home/HomePage.jsx";

const verifyUser = async () => {
  const res = await fetch(`${backendUrl}/auth/user`, {
    method: "GET",
    credentials: "include",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error);
  return json;
};

const App = memo(
  () => {
    const navigate = useNavigate();

    const { authDispatch } = useContext(AuthContext);
    const { setPostsToShow, setUserPosts, userInfo, setUserInfo } = useContext(UserContext);

    const {
      data: authData,
      error: authError,
      isSuccess: isAuthSuccess,
    } = useQuery({
      queryKey: ["authUser"],
      queryFn: verifyUser,
      refetchOnWindowFocus: false,
      retry: false,
      refetchOnMount: false,
      retryOnMount: false,
    });

    useEffect(() => {
      if (isAuthSuccess) {
        toast(<b>Welcome back {authData?.username || ""}</b>, { icon: "👋" });
        setPostsToShow(authData?.postsToShow);
        delete authData?.postsToShow;
        authDispatch({ type: "login", payload: authData });
      }
      if (authError) {
        authDispatch({ type: "logout", payload: null });
        navigate("/auth/login", { replace: true });
      }
    }, [authData, authError]);

    //get profile
    const getProfile = useCallback(async () => {
      let res = await fetch(`${backendUrl}/${authData?.username}`, {
        method: "GET",
        credentials: "include",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      return json;
    });

    const {
      data: profileData,
      error: profileError,
      isSuccess,
      isError,
      refetch: refetchUserPosts,
    } = useQuery({
      queryKey: [`name`],
      queryFn: getProfile,
      refetchOnWindowFocus: false,
      enabled: isAuthSuccess,
    });

    useEffect(() => {
      if (isSuccess) {
        setUserPosts(profileData?.posts);
        delete profileData?.posts;
        setUserInfo(profileData);
        console.log(profileData);
      } else if (isError) {
        toast.error(authError?.message);
      }
    }, [isSuccess]);

    return <HomePage />;
  },
  () => true
);

export default App;
