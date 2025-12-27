import { useEffect, useState } from "react";
import { createContext } from "react";
import useNetworkStatus from "../hooks/useNetworkStatus";
import { Toaster } from "react-hot-toast";

export const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const [tab, setTab] = useState(() => {
    const urlPath = location.pathname.split("/")[1];
    return urlPath === "" ? "home" : urlPath;
  });

  useEffect(() => {
    const urlPath = location.pathname.split("/")[1];
    setTab(urlPath === "" ? "home" : urlPath);
  }, [tab]);
  const [homeCategory, setHomeCategory] = useState("feed");
  const [previewMedia, setPreviewMedia] = useState(null);
  const [postText, setPostText] = useState("");
  const [postMedia, setPostIMedia] = useState(null);
  const [postsToShow, setPostsToShow] = useState([]);
  const [userPosts, setUserPosts] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [userInfo, setUserInfo] = useState({});
  const isOnline = useNetworkStatus();

  const userContextValue = { tab, setTab, homeCategory, setHomeCategory, previewMedia, setPreviewMedia, postText, setPostText, postMedia, setPostIMedia, postsToShow, setPostsToShow, userPosts, setUserPosts, userInfo, setUserInfo, isOnline, notifications, setNotifications };

  return (
    <UserContext.Provider value={userContextValue}>
      {children}
      <Toaster toastOptions={{ style: { maxWidth: "800px" } }} />
    </UserContext.Provider>
  );
};

export default UserContextProvider;
