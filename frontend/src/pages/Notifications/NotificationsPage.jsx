import { memo, useContext, useEffect, useRef, useState } from "react";
import Navbar from "../../components/common/Navbar.jsx";
import avatar02 from "/avatars/boy2.png";
import { IoIosCloseCircle } from "react-icons/io";
import { UserContext } from "../../contexts/UserContext.jsx";
import gsap from "gsap";
import { useQuery } from "@tanstack/react-query";
import backendUrl from "../../utils/backendUrl.js";

const NotificationsPage = () => {
  const notificationPageDiv = useRef();
  const { tab, setTab, notifications, setNotifications } = useContext(UserContext);

  useEffect(() => {
    gsap.from(notificationPageDiv.current, {
      duration: 0.5,
      opacity: 0,
    });
  }, []);

  const { data, isFetching } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const res = await fetch(`${backendUrl}/notifications/fetch`, {
        method: "GET",
        credentials: "include",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      return json;
    },
  });

  useEffect(() => {
    if (data) {
      setNotifications(data);
    }
  }, [data]);

  if (isFetching)
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );

  return (
    <div ref={notificationPageDiv}>
      <div className="flex flex-col items-center p-10 gap-10 justify-center lg:px-[25vw]">
        <header className="text-3xl bg-white text-black px-5 py-2 rounded-2xl">Notifications</header>
        <div className="w-full flex flex-col gap-3">
          {!data.length ? (
            <p className="flex justify-center items-center text-2xl mt-80">No new notifications</p>
          ) : (
            data.map((el) => {
              return <NotificationTile from={el?.from?.username} type={el?.type} profileImg={el?.from?.profileImg} />;
            })
          )}
        </div>
      </div>
      <Navbar tab={tab} setTab={setTab} />
    </div>
  );
};

export default NotificationsPage;

const NotificationTile = memo(({ from, type, profileImg }) => {
  const [closeNoti, setCloseNoti] = useState(false);
  return (
    <div className={`${closeNoti ? "hidden" : "flex items-center justify-between bg-gray-800/75 w-full p-3 rounded-2xl"}`}>
      <div className="flex items-center gap-3">
        <img src={profileImg} className="w-10 rounded-b-full" alt="" />
        <p className="text-lg">
          {from} {type === "like" ? "liked your post." : "started following you."}
        </p>
      </div>
      <div onClick={() => setCloseNoti(true)}>
        <IoIosCloseCircle className="transition-all hover:scale-105 text-4xl text-white cursor-pointer" />
      </div>
    </div>
  );
});
