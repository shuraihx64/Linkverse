import { MdEmojiEmotions } from "react-icons/md";
import { IoMdImage } from "react-icons/io";
import { memo, useContext, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { IoIosCloseCircle } from "react-icons/io";
import baseUrl from "../utils/backendUrl";
import toast from "react-hot-toast";
import { UserContext } from "../contexts/UserContext.jsx";
import { AuthContext } from "../contexts/AuthContext.jsx";
import { useEffect } from "react";
import gsap from "gsap";

export const CreatePost = memo(({ refetchProfileData, tab }) => {
  const { previewMedia, setPreviewMedia, postText, setPostText, postMedia, setPostIMedia } = useContext(UserContext);
  const { authUser } = useContext(AuthContext);

  const handleChange = (e) => {
    const media = e.target.files[0];
    setPostIMedia(media);
    setPreviewMedia(media ? URL.createObjectURL(media) : "");
  };

  const closePreviewMedia = () => {
    gsap.to(".preview-media", {
      opacity: 0,
      scale: 0.9,
      duration: 0.2,
      onComplete: () => {
        setPostIMedia(null);
        setPreviewMedia(null);
      },
    });
  };

  useEffect(() => {
    gsap.from(".preview-media", {
      opacity: 0,
      scale: 0.9,
      duration: 0.5,
    });
  }, [previewMedia]);

  const { mutateAsync: createPost, isPending } = useMutation({
    mutationFn: async (postData) => {
      const res = await fetch(`${baseUrl}/user/${authUser?.username}/posts/create`, {
        method: "POST",
        credentials: "include",
        body: postData,
      });
      if (!res.ok) throw new Error((await res.json()).error);
      return await res.json();
    },
    onSuccess: () => {
      if (tab === "profile") refetchProfileData();
      setPreviewMedia(null);
      setPostIMedia(null);
      setPostText("");
    },
  });

  const handlePost = () => {
    const postData = new FormData();
    if (!postText && !postMedia) return toast.error(<b>Text or media is required</b>);
    postData.append("postText", postText);
    postData.append("postMedia", postMedia);
    toast.promise(createPost(postData), {
      loading: "Posting...",
      success: (data) => <b>{data.message}</b>,
      error: (err) => <b>{err.message}</b>,
    });
  };

  return (
    <div className="w-full border p-5 rounded-2xl border-solid border-gray-600 flex flex-col gap-5 transition-all">
      <div>
        <textarea
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          rows={1}
          placeholder="What's on your mind?"
          className="w-full h-max outline-none border-b border-b-gray-600 px-2 py-2 text-xl resize-none overflow-hidden bg-black"
          onInput={(e) => {
            e.target.style.height = "auto";
            e.target.style.height = `${e.target.scrollHeight}px`;
          }}
          disabled={isPending}
        />
      </div>
      <div className="flex items-center justify-between -my-2">
        <div className="flex gap-3 px-2 items-center">
          <div className="cursor-pointer">
            <label htmlFor="createPostFile" className="cursor-pointer">
              <IoMdImage className={`transition-all hover:scale-105 text-3xl text-primary ${isPending ? "cursor-not-allowed opacity-50" : ""}`} />
            </label>
            <input type="file" name="createPostFile" id="createPostFile" accept=".png,.jpeg" className="hidden" onChange={handleChange} disabled={isPending}></input>
          </div>

          {previewMedia && (
            <button className="flex items-center gap-1 bg-primary text-black pl-2 py-1 pr-3 rounded-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50" onClick={closePreviewMedia} disabled={isPending}>
              <IoIosCloseCircle className="transition-all hover:scale-105 text-3xl" />
              <span className="text-lg font-normal">Clear</span>
            </button>
          )}
        </div>

        <button className="bg-white text-black font-bold rounded-full mr-2 text-lg px-5 py-1.5 disabled:cursor-wait disabled:opacity-50 cursor-pointer w-20" onClick={handlePost} disabled={isPending}>
          {isPending ? <span className="loading loading-spinner loading-lg"></span> : "Post"}
        </button>
      </div>
      {previewMedia && (
        <div className="preview-media flex justify-center items-center ">
          <img src={previewMedia} alt="" className="rounded-2xl max-h-[50vh] mt-1 transition-all hover:scale-101 cursor-pointer" />
        </div>
      )}
    </div>
  );
});
