import { memo, useContext, useEffect, useRef, useState } from "react";
import Navbar from "../../components/common/Navbar.jsx";
import { IoIosCloseCircle } from "react-icons/io";
import { UserContext } from "../../contexts/UserContext.jsx";
import gsap from "gsap";
import { useMutation, useQuery } from "@tanstack/react-query";
import backendUrl from "../../utils/backendUrl.js";
import toast from "react-hot-toast";

const NotificationsPage = () => {
  const { tab, setTab, notifications, setNotifications } = useContext(UserContext);

  useEffect(() => {
    gsap.from("#notificationDiv", {
      duration: 0.5,
      opacity: 0,
    });
  }, []);

  const { data: fetchedNotifications, isFetching } = useQuery({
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
    refetchOnWindowFocus: false,
  });

  const { mutate: deleteNotification, isSuccess: isNotiDeleted } = useMutation({
    mutationFn: async (notificationId) => {
      const res = await fetch(`${backendUrl}/notifications/delete`, {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error);
      return { message: json?.message, notificationId };
    },
    onSuccess: (data) => {
      toast.success(data?.message);
      setNotifications(notifications?.filter((el) => el?._id !== data?.notificationId));
    },
    onError: (err) => toast.error(err.message),
  });

  useEffect(() => {
    if (fetchedNotifications) setNotifications(fetchedNotifications);
  }, [fetchedNotifications]);

  if (isFetching)
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );

  return (
    <>
      <div id="notificationDiv" className="flex flex-col items-center gap-7 justify-center pt-7 lg:w-[800px] max-lg:w-[650px] max-md:w-full">
        <header className="text-3xl">Notifications</header>
        <div className="w-full flex flex-col gap-3">
          {!notifications.length ? (
            <p className="flex justify-center items-center text-2xl mt-[35dvh]">No new notifications</p>
          ) : (
            notifications.map((el) => {
              return <NotificationTile key={el?._id} id={el?._id} from={el?.from?.username} type={el?.type} profileImg={el?.from?.profileImg} deleteNotification={deleteNotification} isNotiDeleted={isNotiDeleted} />;
            })
          )}
        </div>
      </div>
      <Navbar tab={tab} setTab={setTab} />
    </>
  );
};

export default NotificationsPage;

const NotificationTile = memo(({ id, from, type, profileImg, deleteNotification, isNotiDeleted }) => {
  console.log(id);

  return (
    <div className={`flex items-center justify-between bg-gray-800/75 w-full p-3 rounded-2xl gap-3`}>
      <div className="flex items-center gap-3">
        <img src={profileImg} className="w-8 rounded-full" alt="" />
        <p className="text-md">
          <span className="font-bold">{from} </span>
          {type === "like" ? "liked your post." : type === "comment" ? "commented on your post." : "started following you."}
        </p>
      </div>
      <div onClick={() => deleteNotification(id)}>
        <IoIosCloseCircle className="transition-all hover:scale-105 text-4xl text-white cursor-pointer" />
      </div>
    </div>
  );
});
