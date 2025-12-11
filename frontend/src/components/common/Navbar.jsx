import { memo, useEffect, useRef } from "react";
import { GoHomeFill } from "react-icons/go";
import { IoNotifications } from "react-icons/io5";
import { RiAccountBoxFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";

const Navbar = memo(
  ({ tab, setTab }) => {
    const navBar = useRef();
    const activeTabStyle = "max-md:bg-white max-md:text-black max-md:px-5 max-md:py-2 max-md:text-3xl";
    const navigate = useNavigate();

    useEffect(() => {
      gsap.from(navBar.current, {
        duration: 1,
        bottom: "-100%",
        opacity: 0,
        scale: 0,
        ease: "power3.out",
      });
    }, []);

    const changeActiveTab = (e) => {
      setTab(e.currentTarget.id);
      navigate(e.currentTarget.dataset.path);
    };

    return (
      <div ref={navBar} className={`h-dvh flex flex-col max-md:flex-row justify-center items-center gap-15 text-3xl fixed z-999 w-[70px] border-0 border-gray-600 bg-black/60 max-md:h-[70px] max-md:bottom-3 max-md:justify-evenly max-md:gap-0 max-md:w-[60%] max-md:rounded-4xl max-md:left-[50%] max-md:-translate-x-[50%] max-md:px-3.5 backdrop-blur-[10px] shadow-[0_0_10px_0_white] lg:left-0 lg:top-0 lg:shadow-none lg:border lg:p-11`}>
        <div className={`flex justify-center items-center rounded-full transition-all hover:scale-105  ${tab === "home" ? activeTabStyle : ""} max-md:w-[33%]`} id="home" onClick={changeActiveTab} data-path="/">
          <GoHomeFill className="cursor-pointer" />
        </div>
        <div className={`flex justify-center items-center rounded-full transition-all hover:scale-105 ${tab === "notifications" ? activeTabStyle : ""} max-md:w-[33%]`} id="notifications" onClick={changeActiveTab} data-path="/notifications">
          <IoNotifications className="cursor-pointer hover:rotate-5" />
        </div>
        <div className={`flex justify-center items-center rounded-full transition-all hover:scale-105 ${tab === "profile" ? activeTabStyle : ""} max-md:w-[33%]`} id="profile" onClick={changeActiveTab} data-path="/profile">
          <RiAccountBoxFill className="cursor-pointer" />
        </div>
      </div>
    );
  },
  () => true
);

export default Navbar;
