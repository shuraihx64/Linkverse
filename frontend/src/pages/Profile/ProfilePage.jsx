import { memo, useContext, useState, useRef, useEffect, useCallback } from "react";
import Navbar from "../../components/common/Navbar.jsx";
import { BiSolidMessageSquareEdit } from "react-icons/bi";
import { TbLogout } from "react-icons/tb";
import { MdEdit } from "react-icons/md";
import { UserContext } from "../../contexts/UserContext.jsx";
import Post from "../../components/common/Post.jsx";
import backendUrl from "../../utils/backendUrl.js";
import { AuthContext } from "../../contexts/authContext.jsx";
import { useMutation, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { CreatePost } from "../../components/CreatePost.jsx";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const navigate = useNavigate();
  const profilePageDiv = useRef();
  const [temp, setTemp] = useState(null);
  const [coverImg, setCoverImg] = useState("/cover3.jpg");
  const [profileImg, setProfileImg] = useState("/avatars/boy1.png" ?? "/avatar-placeholder.png");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [confirmUpdateImg, setConfirmUpdateImg] = useState(false);
  const { tab, setTab, userPosts, setUserPosts, userInfo, setUserInfo, isOnline } = useContext(UserContext);
  const { authUser } = useContext(AuthContext);
  const formRef = useRef();
  const formBgRef = useRef();

  useEffect(() => {
    gsap.from(profilePageDiv.current, {
      duration: 0.5,
      opacity: 0,
    });
  }, []);

  //----------Getting profile data-----------

  const getProfile = useCallback(async () => {
    let res = await fetch(`${backendUrl}/${authUser?.username}`, {
      method: "GET",
      credentials: "include",
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error);
    return json;
  });

  const {
    data,
    error,
    isSuccess,
    isError,
    isFetching,
    refetch: refetchUserPosts,
  } = useQuery({
    queryKey: ["user", authUser?.username],
    queryFn: getProfile,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: 36000,
  });

  useEffect(() => {
    if (data) {
      setUserPosts(data?.posts);
      setUserInfo({ ...data, refetchUserPosts, posts: null });
    } else if (isError) {
      toast.error(error?.message, { id: "postError" });
    }
  }, [data]);

  //---------------------Handling logout--------------------
  const { data: logoutData, mutate: logout } = useMutation({
    mutationFn: async () => {
      const res = await fetch(`${backendUrl}/auth/logout`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      return json.message;
    },
    onSuccess: (data) => {
      history.replaceState({}, "", "/auth/login");

      navigate("/auth/login", { replace: true });
      toast.success(data);
    },
    onError: (err) => toast.error(err),
  });
  //--------------------------------------------------------

  const ConfirmModal = memo(() => {
    return (
      isConfirmModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-black max-md:w-[90vw] rounded-2xl flex gap-5 items-center justify-center p-5 flex-col border  border-gray-700">
            <p className="text-xl">Confirm Update?</p>
            <div>
              <button className="btn btn-primary mr-5" onClick={() => setConfirmUpdateImg(true)}>
                Update
              </button>
              <button
                className="btn btn-primary bg-black text-white border-gray-600"
                onClick={() => {
                  temp.id === "profileImg" ? setProfileImg(temp.value) : setCoverImg(temp.value);
                  setIsConfirmModalOpen(false);
                }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )
    );
  });
  //-----------------------------------------

  const handleImgChange = (e) => {
    setIsConfirmModalOpen(true);
    const media = URL.createObjectURL(e.target.files[0] || "");
    if (e.target.id === "profile-img") {
      setTemp({ id: "profileImg", value: profileImg });
      setProfileImg(media);
    } else {
      setTemp({ id: "coverImg", value: coverImg });
      setCoverImg(media);
    }
  };

  // if (isFetching)
  //   return (
  //     <div className="flex justify-center items-center p-10 h-dvh">
  //       <div className="flex max-md:w-full flex-col gap-4">
  //         <div className="flex items-center gap-4">
  //           <div className="skeleton h-16 w-16 shrink-0 rounded-full"></div>
  //           <div className="flex flex-col gap-4">
  //             <div className="skeleton h-4 w-20"></div>
  //             <div className="skeleton h-4 w-28"></div>
  //           </div>
  //         </div>
  //         <div className="skeleton h-100 w-full rounded-2xl"></div>
  //       </div>
  //     </div>
  //   );
  return (
    <div ref={profilePageDiv}>
      <div className="hidden">
        <input id="cover-img" type="file" accept=".png,.jpeg" className="hidden" onChange={handleImgChange} />
        <input id="profile-img" type="file" accept=".png,.jpeg" className="hidden" onChange={handleImgChange} />
      </div>
      <div className="flex flex-col items-center px-5 pb-25 gap-5 w-full lg:px-[25vw] transition-all">
        <header className="-mt-5 py-4 sticky top-0 z-500 text-2xl flex justify-between items-center bg-black w-full border-b border-b-gray-600">
          <h1 className="flex-1 text-center -mr-10">Your Profile</h1>
          <TbLogout className="text-4xl cursor-pointer" onClick={() => logout()} />
        </header>
        <div className="w-full">
          {/* Cover image */}
          <div className="relative w-full">
            <img src={coverImg} className="rounded-b-2xl w-full h-full object-cover aspect-3/1" alt="cover image" />
            <label htmlFor="cover-img">
              <BiSolidMessageSquareEdit className="text-4xl absolute bottom-3 right-3 cursor-pointer" />
            </label>
          </div>

          {/* Profile info */}
          <div className="w-full h-42 relative flex gap-10 p-4 max-md:gap-0">
            {/* Profile image */}
            <div id="dp" className="w-50 h-50">
              <img src={profileImg || "avatar-placeholder.png"} alt="profile image" className="w-50 h-50 aspect-square object-cover rounded-full absolute -top-10 max-md:w-40 max-md:h-40 max-md:-top-5" />
              <label htmlFor="profile-img">
                <BiSolidMessageSquareEdit className="text-4xl cursor-pointer -ml-5 absolute left-45 top-30 max-md:top-25 max-md:left-40" />
              </label>
            </div>
            {/* fullname, username, etc... */}
            <div className="profile-info">
              <h1 className="text-2xl max-md:text-xl">{userInfo?.fullname || "Your fullname"}</h1>
              <h2 className="text-lg text-gray-400">@{userInfo?.username || "Your username"}</h2>
              <div className="text-md mt-1.5 flex gap-x-5">
                <p>{userInfo?.followers?.length} followers</p>
                <p>{userInfo?.following?.length} following</p>
              </div>
            </div>
          </div>
          {/* Bio */}
          <div className="flex justify-evenly items-center max-md:flex-col gap-y-3 mb-2">
            <p className="px-2 inline pb-3 rounded-xl self-start">{userInfo?.bio || "Bio will appear here once added"}</p>
            <button className="btn btn-primary text-lg font-medium max-md:w-full" onClick={() => setIsModalOpen(true)}>
              <MdEdit className="mr-0.5" />
              Edit Profile
            </button>{" "}
          </div>
        </div>
        <EditProfileModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} formRef={formRef} formBgRef={formBgRef} userInfo={userInfo} />
        <ConfirmModal />
        <CreatePost refetchUserPosts={refetchUserPosts} tab={"profile"} />
        <h2 className="text-xl">Posted by you</h2>
        {userPosts?.map((post) => (
          <Post key={post._id} postData={post} refetchUserPosts={refetchUserPosts} />
        ))}
      </div>
      <Navbar tab={tab} setTab={setTab} />
    </div>
  );
};

export default ProfilePage;

const EditProfileModal = memo(({ isModalOpen, setIsModalOpen, formRef, formBgRef, userInfo }) => {
  useEffect(() => {
    if (isModalOpen) {
      gsap.from(formRef?.current, {
        duration: 0.3,
        opacity: 0,
        scale: 0.5,
      });
      gsap.from(formBgRef.current, {
        duration: 0.3,
        opacity: 0,
      });
    }
  }, [isModalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isOnline) return toast.error("No connection");
    const formData = new FormData(e.target);
    mutate(Object.fromEntries(formData.entries()));
  };

  const closeDialog = () => {
    gsap.to(formBgRef?.current, {
      duration: 0.3,
      opacity: 0,
      ease: "power1.in",
      onComplete: () => setIsModalOpen(false),
    });
    gsap.to(formRef?.current, {
      duration: 0.3,
      opacity: 0,
      scale: 0.5,
    });
  };

  const [{ currentPassword, newPassword }, setPassword] = useState({ currentPassword: null, newPassword: null });
  return (
    isModalOpen && (
      <div ref={formBgRef} className="fixed top-0 left-0 right-0 bottom-0 bg-black/50 backdrop-blur-sm flex justify-center items-center">
        <form ref={formRef} action="" className="max-md:w-[80vw] h-max bg-black border-2 border-white/20 rounded-xl px-5 pt-7 pb-5" onSubmit={handleSubmit}>
          <h1 className="text-center text-xl">Edit Profile</h1>
          <div id="username-field">
            <label htmlFor="username" className="block mb-2 pl-2">
              User name
            </label>
            <input type="text" name="username" id="username" placeholder={userInfo?.username} className="input rounded-lg w-full mb-3 bg-gray-900 border-none" />
          </div>
          <div id="fullname-field">
            <label htmlFor="fullname" className="block mb-2 pl-2">
              Full name
            </label>
            <input type="text" name="fullname" id="fullname" placeholder={userInfo?.fullname} className="input rounded-lg w-full mb-3 bg-gray-900 border-none" />
          </div>
          <div id="bio-field">
            <label htmlFor="bio" className="block mb-2 pl-2">
              Bio
            </label>
            <textarea
              rows={1}
              placeholder={userInfo?.bio || "Describe yourself"}
              className="w-full outline-none border-none bg-gray-900 resize-none overflow-hidden rounded-lg px-3 py-2 text-sm"
              onInput={(e) => {
                e.target.style.height = "auto";
                e.target.style.height = `${e.target.scrollHeight}px`;
              }}
            />
          </div>
          <hr className="text-gray-600 my-5 rounded-full" />
          <div id="fullname-field">
            <label htmlFor="current-password" className="block mb-2 pl-2">
              Change password
            </label>
            <input type="password" name="current-password" id="current-password" placeholder="Current password" className="input rounded-lg w-full mb-3 bg-gray-900 border-none" />
            <input type="password" name="new-password" id="new-password" placeholder="New password" className="input rounded-lg w-full mb-3 bg-gray-900 border-none" />
          </div>
          <div className="flex justify-center gap-10 mt-3">
            <button type="reset" className="border-white border px-4 py-1 rounded-full cursor-pointer" onClick={closeDialog}>
              close
            </button>
            <button type="submit" className="btn btn-primary" onClick={closeDialog}>
              Update info
            </button>
          </div>
        </form>
      </div>
    )
  );
});

const ConfirmModal = memo(({ isConfirmModalOpen, setIsConfirmModalOpen }) => {
  const [confirmUpdate, setConfirmUpdate] = useState(false);
  return (
    isConfirmModalOpen && (
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
        <div className="bg-black max-md:w-[90vw] rounded-2xl flex gap-5 items-center justify-center p-5 flex-col border  border-gray-700">
          <p className="text-xl">Confirm Update?</p>
          <div>
            <button className="btn btn-primary mr-5" onClick={() => setConfirmUpdate(true)}>
              Update
            </button>
            <button className="btn btn-primary bg-black text-white border-gray-600" onClick={() => setIsConfirmModalOpen(false)}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    )
  );
});
