import { memo, useEffect, useRef } from "react";
import { GoHomeFill } from "react-icons/go";
import { IoNotifications } from "react-icons/io5";
import { RiAccountBoxFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";

const Navbar = memo(({ tab, setTab }) => {
  const navBar = useRef();
  const activeTabStyle = "bg-white text-black max-md:px-5 max-lg:px-5 max-md:py-2 max-lg:py-2 text-3xl lg:px-4 lg:py-3";
  const navigate = useNavigate();

  useEffect(() => {
    gsap.from(navBar.current, {
      duration: 1,
      scale: 0.8,
      ease: "power3.out",
    });
  }, []);

  const changeActiveTab = (e) => {
    setTab(e.currentTarget.dataset.id);
    navigate(e.currentTarget.dataset.path);
  };

  return (
    <div ref={navBar} className={`flex lg:flex-col max-md:flex-row max-lg:flex-row justify-center items-center gap-10 text-3xl fixed z-999 lg:w-[70px] border-2 border-gray-600 bg-black/60 max-md:h-[70px] max-lg:h-[70px] max-md:bottom-3 max-lg:bottom-3 max-md:justify-evenly max-lg:justify-evenly max-md:gap-0 max-lg:gap-0 max-md:w-[60%] max-lg:w-[40%] rounded-4xl max-md:left-[50%] max-lg:left-[50%] max-md:-translate-x-[50%] max-lg:-translate-x-[50%] max-md:px-3.5 max-lg:px-3.5 backdrop-blur-[10px] shadow-[0_0_50px_10px_black] lg:left-5 lg:top-[50%] lg:-translate-y-[50%] lg:shadow-none lg:py-5 lg:px-12`}>
      <div className={`flex justify-center items-center rounded-full lg:rounded-2xl transition-all hover:scale-105  ${tab === "home" ? activeTabStyle : ""} max-md:w-[33%]`}>
        <GoHomeFill data-id="home" className="cursor-pointer" data-path="/" onClick={changeActiveTab} />
      </div>
      <div className={`flex justify-center items-center rounded-full lg:rounded-2xl transition-all hover:scale-105 ${tab === "notifications" ? activeTabStyle : ""} max-md:w-[33%]`}>
        <IoNotifications data-id="notifications" className="cursor-pointer hover:rotate-5" data-path="/notifications" onClick={changeActiveTab} />
      </div>
      <div className={`flex justify-center items-center rounded-full lg:rounded-2xl transition-all hover:scale-105 ${tab === "profile" ? activeTabStyle : ""} max-md:w-[33%]`}>
        <RiAccountBoxFill data-id="profile" className="cursor-pointer" data-path="/profile" onClick={changeActiveTab} />
      </div>
    </div>
  );
});

export default Navbar;
