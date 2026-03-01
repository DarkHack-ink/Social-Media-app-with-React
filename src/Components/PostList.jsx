import { useContext } from "react";
import ViewPost from "./viewPost";
import { PostListContext } from "../Store/PostListProvider.jsx";

const PostList = () => {
  const { postList } = useContext(PostListContext);

  return (
    <>
      {postList.map((post) => (
        <ViewPost
          key={post.Userid}
          title={post.Usertitle}
          content={post.Usercontent}
          Userid={post.Userid}
          reaction={post.reaction}
          Usertags={post.Usertags}
        ></ViewPost>
      ))}
    </>
  );
};
export default PostList;
