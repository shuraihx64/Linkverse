import { useContext, useState, useRef, useEffect, useCallback, useMemo, memo } from "react";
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
import { BiLink } from "react-icons/bi";
import { BsTextParagraph } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoEye, IoEyeOff } from "react-icons/io5";

const ProfilePage = () => {
  const navigate = useNavigate();
  const [temp, setTemp] = useState(null);
  const [coverImg, setCoverImg] = useState(null);
  const [coverImgPreview, setCoverImgPreview] = useState(null);
  const [isCoverImgLoaded, setIsCoverImgLoaded] = useState(false);
  const [profileImg, setProfileImg] = useState(null);
  const [profileImgPreview, setProfileImgPreview] = useState(null);
  const [isProfileImgLoaded, setIsProfileImgLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const { tab, setTab, userPosts, setUserPosts, userInfo, setUserInfo, isOnline } = useContext(UserContext);
  const { authUser } = useContext(AuthContext);

  useEffect(() => {
    gsap.from("#profile-page", {
      duration: 0.5,
      opacity: 0,
    });
  }, []);

  useEffect(() => {
    if (isModalOpen || isConfirmModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "visible";
  }, [isModalOpen, isConfirmModalOpen]);

  //----------Getting profile data-----------
  const getProfile = async () => {
    let res = await fetch(`${backendUrl}/${authUser?.username}`, {
      method: "GET",
      credentials: "include",
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error);
    return json;
  };

  const {
    data,
    error,
    isSuccess,
    isError,
    isFetching,
    refetch: refetchProfileData,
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
      setUserInfo({ ...data, refetchProfileData, posts: null });
      setProfileImgPreview(data?.profileImg);
      setCoverImgPreview(data?.coverImg);
    } else if (isError) {
      toast.error(error?.message, { id: "postError" });
    }
  }, [data, isError, refetchProfileData]);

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
      return json;
    },
    onSuccess: (data) => {
      navigate("/auth/login", { replace: true });
      toast.success(data.message);
    },
    onError: (err) => toast.error(err.message),
  });

  //-------------Handling profile info update-----------------
  const {
    mutate: updateProfile,
    isPending: isUpdatingProfile,
    isSuccess: isProfileUpdated,
  } = useMutation({
    mutationFn: async (data) => {
      const res = await fetch(`${backendUrl}/${userInfo?.username}/update-profile`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      return json;
    },
    onSuccess: (data) => {
      toast.success(data.message);
      refetchProfileData();
      setIsModalOpen(false);
    },
    onError: (err) => toast.error(err.message),
  });

  //-------------------------Handling profile image update-----------------------------
  const {
    mutateAsync: updateProfileImage,
    isPending: isUpdatingProfileImage,
    isSuccess: isProfileImageUpdated,
  } = useMutation({
    mutationFn: async (data) => {
      const res = await fetch(`${backendUrl}/${userInfo?.username}/update-profile`, {
        method: "PATCH",
        credentials: "include",
        body: data,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      return json;
    },
    onSuccess: () => {
      refetchProfileData();
      setProfileImg(null);
      setCoverImg(null);
    },
  });

  const handleImgChange = (e) => {
    setIsConfirmModalOpen(true);
    const media = e.target.files[0];
    if (e.target.id === "profileImg") {
      setProfileImg(media);
      setTemp({ id: "profileImg", value: profileImgPreview });
      setProfileImgPreview(URL.createObjectURL(media));
    } else if (e.target.id === "coverImg") {
      setCoverImg(media);
      setTemp({ id: "coverImg", value: coverImgPreview });
      setCoverImgPreview(URL.createObjectURL(media));
    }
  };

  if (isFetching)
    return (
      <div className="flex justify-center items-center p-10 h-dvh">
        <div className="flex max-md:w-full flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="skeleton h-16 w-16 shrink-0 rounded-full"></div>
            <div className="flex flex-col gap-4">
              <div className="skeleton h-4 w-20"></div>
              <div className="skeleton h-4 w-28"></div>
            </div>
          </div>
          <div className="skeleton h-100 w-full rounded-2xl"></div>
        </div>
      </div>
    );

  return (
    <div id="profile-page">
      <div className="hidden">
        <input id="coverImg" type="file" accept=".png,.jpeg" className="hidden" onChange={handleImgChange} />
        <input id="profileImg" type="file" accept=".png,.jpeg" className="hidden" onChange={handleImgChange} />
      </div>
      <div className="flex flex-col items-center pb-25 gap-5 lg:w-[800px] max-lg:w-[650px] max-md:w-full transition-all">
        <header className="-mt-5 py-4 sticky top-0 z-500 text-2xl flex justify-between items-center bg-black w-full border-b border-b-gray-600">
          <h1 className="flex-1 text-center -mr-10">Your Profile</h1>
          <TbLogout className="text-4xl cursor-pointer" onClick={() => logout()} />
        </header>
        <div className="w-full">
          {/* Cover image */}
          <div className={`relative w-full`}>
            <img src={coverImgPreview || "/cover.png"} className="rounded-b-2xl w-full h-full object-cover aspect-3/1" alt="cover image" />
            <label htmlFor="coverImg">
              <BiSolidMessageSquareEdit className="text-4xl absolute bottom-3 right-3 cursor-pointer" />
            </label>
          </div>
          {/* Profile info */}
          <div className="w-full h-42 relative flex gap-10 p-4 max-md:gap-0">
            {/* Profile image */}
            <div id="dp" className={`w-50 h-50`}>
              <img src={profileImgPreview || "/avatar-placeholder.png"} alt="profile image" className="w-50 h-50 aspect-square object-cover rounded-full absolute -top-10 max-md:w-40 max-md:h-40 max-md:-top-5 max-lg:w-40 max-lg:h-40 max-lg:-top-5" />
              <label htmlFor="profileImg">
                <BiSolidMessageSquareEdit className="text-4xl cursor-pointer -ml-5 absolute left-48 top-30 max-md:top-25 max-md:left-40 max-lg:top-25 max-lg:left-40" />
              </label>
            </div>
            {/* fullname, username, etc... */}
            <div className="profile-info">
              <h1 className="text-2xl max-md:text-xl">{data?.fullname || "Your fullname"}</h1>
              <h2 className="text-lg text-gray-400">@{data?.username || "Your username"}</h2>
              <div className="text-md mt-1.5 flex gap-x-5">
                <p>{userInfo?.followers?.length ?? "N/A"} followers</p>
                <p>{userInfo?.following?.length ?? "N/A"} following</p>
              </div>
            </div>
          </div>
          {/* Bio */}
          <div className="relative flex justify-evenly items-center max-md:flex-col max-lg:flex-col gap-y-3 mb-2">
            <p className="px-2 inline pb-3 rounded-xl self-start lg:w-full lg:pt-5 lg:text-xl">{userInfo?.bio || "Bio will appear here once added"}</p>
            <button className="btn btn-primary text-lg font-medium max-md:w-full max-lg:w-full lg:absolute lg:-top-35 lg:right-5" onClick={() => setIsModalOpen(true)}>
              <MdEdit className="mr-0.5" />
              Edit Profile
            </button>{" "}
          </div>
        </div>
        <EditProfileModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} isProfileUpdated={isProfileUpdated} isOnline={isOnline} isUpdatingProfile={isUpdatingProfile} updateProfile={updateProfile} />
        <ConfirmModal isOnline={isOnline} profileImg={profileImg} coverImg={coverImg} updateProfileImage={updateProfileImage} isConfirmModalOpen={isConfirmModalOpen} setIsConfirmModalOpen={setIsConfirmModalOpen} temp={temp} isUpdatingProfileImage={isUpdatingProfileImage} setProfileImgPreview={setProfileImgPreview} setCoverImgPreview={setCoverImgPreview} />
        <CreatePost refetchProfileData={refetchProfileData} tab={"profile"} />
        {userPosts.length ? <h2 className="text-xl">Posted by you</h2> : <h2 className="text-xl mt-10">You haven't posted anything yet</h2>}
        {userPosts.length ? userPosts?.map((post) => <Post key={post._id} postData={post} refetchProfileData={refetchProfileData} />) : null}
      </div>
      <Navbar tab={tab} setTab={setTab} />
    </div>
  );
};

export default ProfilePage;

//---------------------Confirm Modal-----------------------
const ConfirmModal = ({ isOnline, profileImg, coverImg, updateProfileImage, isConfirmModalOpen, setIsConfirmModalOpen, temp, setProfileImgPreview, setCoverImgPreview, isUpdatingProfileImage }) => {
  useEffect(() => {
    if (isConfirmModalOpen) {
      gsap.from(".confirm-modal", {
        duration: 0.3,
        opacity: 0,
        scale: 0.5,
      });
      gsap.from(".confirm-modal-bg", {
        duration: 0.3,
        opacity: 0,
      });
    }
  }, [isConfirmModalOpen]);

  const closeConfirmModal = () => {
    temp.id === "profileImg" ? setProfileImgPreview(temp.value) : setCoverImgPreview(temp.value);
    gsap.to(".confirm-modal", {
      duration: 0.3,
      opacity: 0,
      scale: 0.5,
    });
    gsap.to(".confirm-modal-bg", {
      duration: 0.3,
      opacity: 0,
      onComplete: () => setIsConfirmModalOpen(false),
    });
  };

  const updateImage = useCallback(() => {
    if (!isOnline) return toast.error("No connection");
    const formData = new FormData();
    profileImg && formData.append("profileImg", profileImg);
    coverImg && formData.append("coverImg", coverImg);
    toast.promise(updateProfileImage(formData), {
      loading: "Updating...",
      success: (data) => {
        <b>{data.message}</b>;
        closeConfirmModal();
      },
      error: (err) => <b>{err.message}</b>,
    });
  }, [isOnline, profileImg, coverImg, updateProfileImage]);

  return (
    isConfirmModalOpen && (
      <div className="confirm-modal-bg z-400 fixed inset-0 bg-black/50 flex justify-center items-center">
        <div className="confirm-modal bg-black max-md:w-[90vw] rounded-2xl flex gap-5 items-center justify-center p-5 flex-col border border-gray-700">
          <p className="text-xl">Confirm Update?</p>
          <div>
            <button className="btn btn-primary mr-5 w-25" onClick={updateImage}>
              {isUpdatingProfileImage ? <span className="loading loading-spinner loading-lg"></span> : "Update"}
            </button>
            <button className="btn btn-primary bg-black text-white border-gray-600" onClick={closeConfirmModal}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    )
  );
};

//-------------------Edit Profile Modal--------------------
const EditProfileModal = memo(({ isModalOpen, isProfileUpdated, isOnline, isUpdatingProfile, updateProfile, setIsModalOpen }) => {
  const [updatedProfileInfo, setUpdatedProfileInfo] = useState({ username: "", fullname: "", bio: "", link: "", currentPassword: "", newPassword: "", confirmNewPassword: "" });

  useEffect(() => {
    if (isModalOpen) {
      gsap.from("#profile-update-form", {
        duration: 0.3,
        opacity: 0,
        scale: 0.5,
      });
      gsap.from("#profile-update-form-bg", {
        duration: 0.3,
        opacity: 0,
      });
    }
  }, [isModalOpen]);

  useEffect(() => {
    if (isProfileUpdated) {
      setUpdatedProfileInfo({ username: "", fullname: "", bio: "", link: "", currentPassword: "", newPassword: "", confirmNewPassword: "" });
    }
  }, [isProfileUpdated]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!isOnline) return toast.error("No connection");
      updateProfile(updatedProfileInfo);
    },
    [isOnline, updatedProfileInfo]
  );

  const handleChange = useCallback((e) => {
    setUpdatedProfileInfo((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  }, []);

  const closeModal = useCallback(() => {
    gsap.to("#profile-update-form", {
      duration: 0.3,
      opacity: 0,
      ease: "power1.in",
      scale: 0.5,
    });
    gsap.to("#profile-update-form-bg", {
      duration: 0.3,
      opacity: 0,
      onComplete: () => setIsModalOpen(false),
    });
  }, []);

  // const disableSubmit = () => {
  //   if (updatedProfileInfo.currentPassword) {
  //     if (updatedProfileInfo.newPassword === updatedProfileInfo.confirmNewPassword) return true;
  //   }
  // };

  return (
    isModalOpen && (
      <div id="profile-update-form-bg" className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-10001">
        <form id="profile-update-form" className="max-md:w-[80vw] h-max bg-black border-2 border-white/20 rounded-xl px-5 pt-7 pb-5" onSubmit={handleSubmit}>
          <h1 className="text-center text-xl">Edit Profile</h1>
          <div id="username-field">
            <label htmlFor="username" className="flex items-center gap-1 mb-2 pl-2">
              <FaUser />
              User name
            </label>
            <input type="text" name="username" id="username" value={updatedProfileInfo?.username} placeholder="Your username" className="input rounded-lg w-full mb-3 bg-gray-900 border-none" onChange={handleChange} />
          </div>
          <div id="fullname-field">
            <label htmlFor="fullname" className="flex items-center gap-1 mb-2 pl-2">
              <FaUser />
              Full name
            </label>
            <input type="text" name="fullname" id="fullname" value={updatedProfileInfo?.fullname} placeholder="Your fullname" className="input rounded-lg w-full mb-3 bg-gray-900 border-none" onChange={handleChange} />
          </div>
          <div id="bio-field">
            <label htmlFor="bio" className="flex items-center gap-1 mb-2 pl-2">
              <BsTextParagraph />
              Bio
            </label>
            <textarea
              id="bio"
              maxLength={50}
              value={updatedProfileInfo?.bio}
              placeholder="Tell about yourself"
              className="w-full outline-none border-none bg-gray-900 resize-none overflow-hidden rounded-lg px-3 py-2 text-sm"
              onInput={(e) => {
                e.target.style.height = "auto";
                e.target.style.height = `${e.target.scrollHeight}px`;
              }}
              onChange={handleChange}
            />
          </div>
          <div id="link-field">
            <label htmlFor="link" className="flex items-center gap-1 mb-2 pl-2">
              <BiLink />
              Link
            </label>
            <input type="text" name="link" id="link" value={updatedProfileInfo?.link} placeholder="eg: https://example.com/your-account" className="input rounded-lg w-full mb-3 bg-gray-900 border-none" onChange={handleChange} />
          </div>
          <hr className="text-gray-600 my-5 rounded-full" />
          <div id="fullname-field">
            <label htmlFor="currentPassword" className="flex items-center gap-1 mb-2 pl-2">
              <RiLockPasswordFill />
              Change password
            </label>
            <input type="password" name="currentPassword" id="currentPassword" value={updatedProfileInfo?.currentPassword} placeholder="Current password" className="input rounded-lg w-full mb-3 bg-gray-900 border-none" onChange={handleChange} />
            <input type="password" name="newPassword" id="newPassword" value={updatedProfileInfo?.newPassword} placeholder="New password" className="input rounded-lg w-full mb-3 bg-gray-900 border-none" onChange={handleChange} />
            <input type="password" name="confirmNewPassword" id="confirmNewPassword" value={updatedProfileInfo?.confirmNewPassword} placeholder="Confirm New password" className="input rounded-lg w-full mb-3 bg-gray-900 border-none" onChange={handleChange} />
          </div>
          <div className="flex justify-center gap-10 mt-3">
            <button type="reset" className="border-white border px-4 py-1 rounded-full cursor-pointer" onClick={closeModal}>
              close
            </button>
            <button type="submit" className="btn btn-primary" disabled={isUpdatingProfile}>
              {isUpdatingProfile ? <span className="loading loading-spinner loading-lg">Updating</span> : "Update info"}
            </button>
          </div>
        </form>
      </div>
    )
  );
});
