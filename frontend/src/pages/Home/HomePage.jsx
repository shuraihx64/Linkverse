import Navbar from "../../components/common/Navbar.jsx";
import RightSideBar from "../../components/common/RightSideBar.jsx";
import { useContext, useEffect } from "react";
import Posts from "./Posts.jsx";
import { UserContext } from "../../contexts/UserContext.jsx";
import { memo } from "react";
import gsap from "gsap";

const HomePage = memo(() => {
  const { tab, setTab, homeCategory, setHomeCategory } = useContext(UserContext);

  useEffect(() => {
    gsap.from("#homePage", {
      duration: 0.5,
      opacity: 0,
    });
    gsap.from(".post-div", {
      y: 50,
      opacity: 0,
      scale: 0.9,
      duration: 0.7,
      stagger: 0.2,
    });
  }, []);

  return (
    <div id="homePage" className="lg:w-[800px] max-lg:w-[650px] max-md:w-full flex justify-center flex-col items-center">
      <Navbar tab={tab} setTab={setTab} />
      <div className={`bg-black w-full flex flex-col justify-center items-center`}>
        <header className="max-md:text-3xl md:text-3xl mt-5 lg:text-4xl lg:my-6 ">Linkverse</header>
        {/* <div className="flex lg:mb-5 max-lg:mb-5 w-[80%] justify-center items-center border border-gray-600 rounded-full">
          <div className={`cursor-pointer w-full h-full text-center rounded-full mx-3 my-3 py-1 text-lg ${homeCategory === "feed" ? "bg-white text-black" : "text-white hover:bg-gray-700"}`} onClick={() => setHomeCategory("feed")}>
            Feed
          </div>
          <div className={`cursor-pointer w-full h-full text-center rounded-full m-3 py-1 text-lg ${homeCategory === "following" ? "bg-white text-black" : "text-white hover:bg-gray-700"}`} onClick={() => setHomeCategory("following")}>
            Following
          </div>
        </div> */}
      </div>
      <Posts homeCategory={homeCategory} />
      <RightSideBar />
    </div>
  );
});

export default HomePage;
