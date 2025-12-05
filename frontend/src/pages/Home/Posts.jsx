import React, { useContext } from "react";
import { CreatePost } from "../../components/CreatePost";
import Post from "../../components/common/Post.jsx";
import { useQuery } from "@tanstack/react-query";
import backendUrl from "../../utils/backendUrl.js";
import { UserContext } from "../../contexts/UserContext.jsx";

const Posts = ({ pos }) => {
  const { postsToShow } = useContext(UserContext);

  return (
    <div className={`${pos} max-md:m-5 w-full flex flex-col gap-5 max-md:no-scrollbar max-md:mb-25`}>
      <CreatePost />
      {postsToShow?.length ? postsToShow.map((post) => <Post key={post._id} postData={post} />) : <div className="flex justify-center items-center text-3xl max-md:mt-25">Nothing to show</div>}
    </div>
  );
};

export default Posts;
