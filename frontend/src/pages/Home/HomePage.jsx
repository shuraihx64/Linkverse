import Navbar from "../../components/common/Navbar";
import RightSideBar from "../../components/common/RightSideBar";
import logo from "../../assets/images/logo.png";
import { useContext, useEffect, useRef, useState } from "react";
import Posts from "./Posts";
import { UserContext } from "../../contexts/UserContext";
import { AuthContext } from "../../contexts/authContext";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { memo } from "react";
import gsap from "gsap";

const HomePage = memo(
  () => {
    const homePageDiv = useRef();
    const { state: navState } = useLocation();
    const { tab, setTab, homeCategory, setHomeCategory } = useContext(UserContext);
    const { authUser } = useContext(AuthContext);

    useEffect(() => {
      gsap.from(homePageDiv.current, {
        duration: 0.5,
        opacity: 0,
      });
      gsap.from(".post-div", {
        // y: 100,
        // opacity: 0,
        // scale: 0.9,
        // duration: 0.7,
        // stagger: 0.2,
      });
    }, []);

    return (
      <div className="w-full lg:px-[25vw] flex justify-center flex-col items-center max-md:px-5" ref={homePageDiv}>
        {/* <img src={logo} alt="" className="w-20 h-20 fixed z-50 m-2.5 cursor-pointer" /> */}
        <Navbar tab={tab} setTab={setTab} />
        <div className={`bg-black w-full flex flex-col justify-center items-center`}>
          <header className="max-md:text-3xl my-3 lg:text-4xl lg:my-6 overflow-hidden">Linkverse</header>
          <div className="flex lg:mb-5 w-[80%] justify-center items-center border border-gray-600 rounded-full">
            <div className={`cursor-pointer w-full h-full text-center rounded-full mx-3 my-3 py-1 text-lg ${homeCategory === "feed" ? "bg-white text-black" : "text-white hover:bg-gray-700"}`} onClick={() => setHomeCategory("feed")}>
              Feed
            </div>
            {/* <div className="w-1 h-8 rounded-full bg-white" /> */}
            <div className={`cursor-pointer w-full h-full text-center rounded-full m-3 py-1 text-lg ${homeCategory === "following" ? "bg-white text-black" : "text-white hover:bg-gray-700"}`} onClick={() => setHomeCategory("following")}>
              Following
            </div>
          </div>
        </div>
        <Posts homeCategory={homeCategory} />
        <RightSideBar />
      </div>
    );
  },
  () => true
);

export default HomePage;
