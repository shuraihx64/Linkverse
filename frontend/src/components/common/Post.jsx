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
  const { mutate: followOrUnfollowUser } = useMutation({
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

  const { data, mutate: likeDislikePost } = useMutation({
    mutationFn: async (postId) => {
      const res = await fetch(`${backendUrl}/${authUser.username}/posts/like/${postId}`, {
        method: "POST",
        credentials: "include",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      return json.message;
    },
    onSuccess: (data) => {
      toast.success(data);
      setIsLiked(data === "Liked" ? true : false);
    },
    onError: (err) => toast.error(err.message),
  });
  const [isLiked, setIsLiked] = useState(() => (likes?.includes(authUser?.userId) ? true : false));
  const [likeCount, setLikeCount] = useState(() => likes?.length);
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

  // useEffect(() => {
  //   if (userInfo?.following) {
  //     setIsFollowingPostAuthor(userInfo.following.includes(userId?._id) ? true : false);
  //   }
  // }, [userInfo]);

  // useEffect(() => {
  //   if (authUser?._id) {
  //     setIsLiked(likes?.includes(authUser?._id ? true : false));
  //   }
  // }, [authUser]);

  // useEffect(() => {
  //   if (isPostImgClicked) {
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     document.body.style.overflow = "";
  //   }
  // }, [isPostImgClicked]);
  console.log(userId);

  const handleLikeDislike = () => {
    likeDislikePost(postId);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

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
          <img src={userId?.profileImg || "avatar-placeholder.png"} alt="profile image" className="w-12 h-12 rounded-full cursor-pointer" />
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

      <div className="w-full flex text-xl justify-between select-none text-primary">
        <div className={`w-1/3 flex items-center gap-2 cursor-pointer justify-center`} onClick={handleLikeDislike}>
          <FaHeart className={`transition-all active:scale-80 size-7 ${isLiked ? "text-red-500!" : "text-white"}`} />
          <span className="text-base">{likeCount}</span>
        </div>
        <div className="w-1/3 flex items-center gap-2 cursor-pointer justify-center" onClick={() => setIsCommentClicked((prev) => !prev)}>
          <FaComment className=" size-7" />
          <span className="text-base">{comments?.length}</span>
        </div>
        <div className="w-1/3 flex items-center gap-2 cursor-pointer justify-center">
          <PiShareFatFill className=" size-7" />
          <span className="text-base">210</span>
        </div>
      </div>
      {isCommentCliked && <CommentBlock userId={userId} comments={comments} postId={postId} authUser={authUser} />}
    </div>
  );
};

export default Post;

const CommentBlock = memo(({ comments, postId, authUser }) => {
  const commentInput = useRef();

  const { mutate: comment } = useMutation({
    mutationFn: async (text) => {
      const res = await fetch(`${backendUrl}/${authUser?.username}/posts/comment/${postId}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: authUser.userId, commentText: text }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error);
      return json.message;
    },
    onSuccess: (data) => {
      toast.success(data);
      comments.unshift({ _id: Math.random().toString(), userId: { username: authUser.username, profileImg: authUser.profileImg }, text: commentInput.current.value, commentedAt: Date.now() });
      commentInput.current.value = "";
    },
    onError: (err) => toast.error(err?.message),
  });

  const postComment = () => {
    comment(commentInput.current.value);
  };
  return (
    <div className="flex flex-col gap-5" id="current-user">
      <div className="w-full h-0.5 bg-gray-500 rounded-full mb-3" />
      <div>
        <div className="flex gap-3 items-center">
          <img src={authUser?.profileImg || "avatar-placeholder.png"} className="w-7 rounded-full" alt="" />
          <span>You</span>
        </div>
        <div className="flex justify-between items-center gap-5 mt-1">
          <textarea
            ref={commentInput}
            name="current-user-comment"
            id="current-user-comment"
            placeholder="Comment here..."
            className="w-full outline-none border-b-gray-600 border-b p-2 resize-none overflow-hidden"
            rows={1}
            onInput={(e) => {
              e.target.style.height = "auto";
              e.target.style.height = `${e.target.scrollHeight}px`;
            }}></textarea>
          <div className="text-2xl cursor-pointer hover:scale-105" onClick={postComment}>
            <IoSend />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5 justify-center items-center">
        {!comments?.length ? (
          <p className="text-center">No comments</p>
        ) : (
          comments?.map(({ _id, userId, text, commentedAt }) => {
            return (
              <div key={_id} className="w-full">
                <div className="flex gap-3 items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <img src={userId?.profileImg || "avatar-placeholder.png"} alt="" className="w-7 rounded-full" />
                    <span className="text-sm bg-gray-300 text-black px-3 py-1 rounded-2xl">{userId?.username === authUser?.username ? userId?.username + " (You)" : userId?.username || "Unknown"}</span>
                  </div>
                  <p className="text-xs text-gray-400 flex items-center">{formatDistanceToNow(commentedAt, { addSuffix: true, includeSeconds: true })}</p>
                </div>
                <p className="mt-3 pl-10 whitespace-pre-line">{text}</p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
});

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
