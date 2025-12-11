import { useContext } from "react";
import { CreatePost } from "../../components/CreatePost";
import Post from "../../components/common/Post.jsx";
import { UserContext } from "../../contexts/UserContext.jsx";

const Posts = () => {
  const { postsToShow } = useContext(UserContext);

  return (
    <div className={`max-md:m-5 w-full flex flex-col gap-5 max-md:no-scrollbar max-md:mb-25`}>
      <CreatePost />
      {postsToShow?.length ? postsToShow?.map((post) => <Post key={post?._id} postData={post} />) : <div className="text-center mt-30 text-2xl">No posts available</div>}
    </div>
  );
};

export default Posts;
