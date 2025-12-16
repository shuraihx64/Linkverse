import { useRef, useState, memo, useContext, useEffect, useCallback } from "react";
import avatar01 from "/avatars/boy1.png";
import post01 from "/posts/post1.png";
import { FaHeart } from "react-icons/fa6";
import { FaComment } from "react-icons/fa";
import { PiShareFatFill } from "react-icons/pi";
import { IoSend } from "react-icons/io5";
import { IoIosCloseCircle } from "react-icons/io";
import { UserContext } from "../../contexts/UserContext";
import backendUrl from "../../utils/backendUrl";
import { useMutation, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { formatDistanceToNow } from "date-fns";
import { MdDelete, MdCancel } from "react-icons/md";
import { RiUserFollowFill } from "react-icons/ri";
import { TiTick } from "react-icons/ti";
import { AuthContext } from "../../contexts/authContext";

const followOrUnfollow = async (username) => {
  const res = await fetch(`${backendUrl}/follow/${username}`, {
    method: "POST",
    credentials: "include",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error);
  return json;
};

const deleteUserPost = async (postId, username) => {
  const res = await fetch(`${backendUrl}/${username}/posts/delete/${postId}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error((await res.json()).error);
  return await res.json();
};

const Post = ({ postData: { _id: postId, userId, text, img, likes, comments, createdAt }, refetchProfileData }) => {
  const { tab } = useContext(UserContext);
  const { authUser } = useContext(AuthContext);
  const { data, mutate: followOrUnfollowUser } = useMutation({
    mutationFn: () => followOrUnfollow(userId.username),
    onSuccess: (data) => {
      toast.success(data.message);
      setIsFollowingPostAuthor(data.message === "Following" ? true : false);
    },
    onError: (err) => {
      toast.error(err.message);
      setIsFollowingPostAuthor(false);
    },
  });
  const [isLiked, setIsLiked] = useState(false);
  const [isCommentCliked, setIsCommentClicked] = useState(false);
  const [isDeleteCliked, setIsDeleteClicked] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isPostImgClicked, setIsPostImgClicked] = useState(false);
  const [imgPreview, setImgPreview] = useState(null);
  const { userInfo } = useContext(UserContext);
  const [isFollowingPostAuthor, setIsFollowingPostAuthor] = useState(() => {
    if (authUser?.following) {
      return authUser.following?.includes(userId?._id) ? true : false;
    }
  });

  useEffect(() => {
    if (userInfo?.following) {
      setIsFollowingPostAuthor(userInfo.following.includes(userId?._id) ? true : false);
    }
  }, [userInfo]);

  // useEffect(() => {
  //   if (isPostImgClicked) {
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     document.body.style.overflow = "";
  //   }
  // }, [isPostImgClicked]);

  const openImgPreview = (e) => {
    setImgPreview(e.target.src);
    setIsPostImgClicked(true);
  };
  const closeImgPreview = function (e) {
    if (e.target.id === "postImgPreview") setIsPostImgClicked(false);
  };
  return (
    <div className="post-div flex flex-col gap-10 border w-full rounded-2xl p-8 border-solid border-gray-600">
      {isPostImgClicked && (
        <div id="postImgPreview" className="fixed z-1001 inset-0 bg-black/50 backdrop-blur-[10px] flex flex-col justify-center items-center p-5 w-full h-screen" onClick={closeImgPreview}>
          <img src={imgPreview} alt="" className="rounded-xl lg:max-w-[50vw] max-md:w-[90vw] max-h-[90dvh]" />
        </div>
      )}
      <div className="flex items-center gap-5 justify-between" data-id="post-info">
        <div className="flex items-center gap-5">
          <img src={avatar01} alt="profile image" className="w-12 h-12 rounded-full cursor-pointer" />
          <div>
            <p className="text-lg font-semibold cursor-pointer">
              {userId?.username || "Unknown"} {tab === "profile" && "(You)"}
            </p>
            <p className="text-sm">{formatDistanceToNow(createdAt, { addSuffix: true, includeSeconds: true })}</p>
          </div>
        </div>
        {tab === "home" ? (
          userId?.username && (
            <button className="btn btn-primary" onClick={followOrUnfollowUser}>
              {isFollowingPostAuthor ? <RiUserFollowFill className="text-lg" /> : "Follow"}
            </button>
          )
        ) : (
          <div className="text-white text-2xl">{isDeleteCliked ? <DeleteConfirm postId={postId} username={userId?.username} setIsDeleteClicked={setIsDeleteClicked} refetchProfileData={refetchProfileData} /> : <MdDelete onClick={() => setIsDeleteClicked(true)} className="cursor-pointer" />}</div>
        )}
      </div>
      {text && (
        <div className="text-xl whitespace-pre-line" data-id="post-text">
          {text}
        </div>
      )}
      {!isImageLoaded && <div className="skeleton max-md:h-50 w-full rounded-2xl"></div>}

      {img && (
        <div className="w-full flex justify-center">
          <img onLoad={() => setIsImageLoaded(true)} src={img} alt="post image" className={`rounded-2xl cursor-pointer transition-all duration-300 hover:scale-102 max-h-[40dvh] ${!isImageLoaded ? "hidden opacity-0" : "block opacity-100"}`} onClick={openImgPreview} />
        </div>
      )}

      <div className="w-full flex justify-evenly items-center text-xl select-none text-primary">
        <div className={`flex justify-evenly items-center gap-2 cursor-pointer`} onClick={() => setIsLiked((prev) => !prev)}>
          <FaHeart className={`size-7 transition-all ${isLiked ? "text-red-500" : "text-white"}`} />
          <span className="text-base">1.5K</span>
        </div>
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsCommentClicked((prev) => !prev)}>
          <FaComment className=" size-7" />
          <span className="text-base">524</span>
        </div>
        <div className="flex items-center gap-2 cursor-pointer">
          <PiShareFatFill className=" size-7" />
          <span className="text-base">210</span>
        </div>
      </div>
      {isCommentCliked && <CommentBlock />}
    </div>
  );
};

export default Post;

const CommentBlock = memo(
  () => {
    return (
      <div className="w-full flex flex-col gap-5" id="current-user">
        <div className="w-full h-0.5 bg-white rounded-full mb-3" />
        <div>
          <div className="flex gap-3">
            <img src={avatar01} className="w-7" alt="" />
            <span>You</span>
          </div>
          <div className="flex justify-between items-center gap-5 mt-1">
            <textarea
              name="current-user-comment"
              id="current-user-comment"
              placeholder="Comment here..."
              className="w-full outline-none border-b-gray-600 border-b p-2 resize-none overflow-hidden"
              rows={1}
              onInput={(e) => {
                e.target.style.height = "auto";
                e.target.style.height = `${e.target.scrollHeight}px`;
              }}></textarea>
            <div className="text-2xl cursor-pointer hover:scale-105">
              <IoSend />
            </div>
          </div>
        </div>
        <div id="user-comments" className="flex flex-col gap-5">
          <div>
            <div className="flex gap-3">
              <img src={avatar01} alt="" className="w-7" />
              <span>user52</span>
            </div>
            <p className="mt-3">useful! thank you.</p>
          </div>
          <div>
            <div className="flex gap-3">
              <img src={avatar01} alt="" className="w-7" />
              <span>user59</span>
            </div>
            <p className="mt-3">awesome</p>
          </div>
        </div>
      </div>
    );
  },
  () => true
);

const DeleteConfirm = memo(
  ({ postId, username, setIsDeleteClicked, refetchProfileData }) => {
    const {
      mutateAsync: deletePost,
      data,
      error,
      isSuccess,
      isPending: isDeleting,
    } = useMutation({
      mutationFn: deleteUserPost,
      onSuccess: () => {
        setIsDeletionConfirmed(true);
        setIsDeleteClicked(false);
        refetchProfileData();
      },
    });
    const handleClick = () => {
      toast.promise(deletePost(postId, username), {
        loading: "Deleting...",
        success: (data) => <b>{data.message}</b>,
        error: (err) => <b>{err.message}</b>,
      });
    };

    const [isDeletionConfirmed, setIsDeletionConfirmed] = useState(false);
    return (
      <div className={`flex gap-2 p-2 rounded-xl text-[25px] ${isDeleting ? "bg-white/50" : "bg-white"}`}>
        <button className="text-black cursor-pointer" disabled={isDeleting}>
          <MdCancel
            onClick={() => {
              setIsDeletionConfirmed(false);
              setIsDeleteClicked(false);
            }}
          />
        </button>
        <button className="text-black cursor-pointer" disabled={isDeleting}>
          <TiTick onClick={handleClick} />
        </button>
      </div>
    );
  },
  () => true
);
