import { memo, useContext, useEffect, useRef } from "react";
import Navbar from "../../components/common/Navbar.jsx";
import avatar02 from "/avatars/boy2.png";
import { IoIosCloseCircle } from "react-icons/io";
import { UserContext } from "../../contexts/UserContext.jsx";
import gsap from "gsap";

const NotificationsPage = () => {
  const notificationPageDiv = useRef();
  const { tab, setTab } = useContext(UserContext);

  useEffect(() => {
    gsap.from(notificationPageDiv.current, {
      duration: 0.5,
      opacity: 0,
    });
  }, []);

  return (
    <div ref={notificationPageDiv}>
      <div className="flex flex-col items-center p-10 gap-10 justify-center lg:px-[25vw]">
        <header className="text-4xl">Notifications</header>
        <div className="w-full flex flex-col gap-3">
          <NotificationTile />
          <NotificationTile />
          <NotificationTile />
          <NotificationTile />
          <NotificationTile />
          <NotificationTile />
          <NotificationTile />
          <NotificationTile />
          <NotificationTile />
        </div>
      </div>
      <Navbar tab={tab} setTab={setTab} />
    </div>
  );
};

export default NotificationsPage;

const NotificationTile = memo(({ from = "user875", type = "follow" }) => {
  return (
    <div className="flex items-center justify-between bg-gray-800/75 w-full p-3 rounded-2xl">
      <div className="flex items-center gap-3">
        <img src={avatar02} className="w-10" alt="" />
        <p className="text-lg">
          {from} {type === "like" ? "liked your post." : "started following you."}
        </p>
      </div>
      <div>
        <IoIosCloseCircle className="transition-all hover:scale-105 text-4xl text-white cursor-pointer" />
      </div>
    </div>
  );
});
