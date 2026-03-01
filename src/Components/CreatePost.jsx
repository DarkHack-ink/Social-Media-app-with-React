import { useRef, useContext } from "react";
import { PostListContext } from "../Store/PostListProvider.jsx";

const CreatePost = ({ setSelectedTab }) => {
  const { addPost } = useContext(PostListContext);

  const idRef = useRef();
  const titleRef = useRef();
  const contentRef = useRef();
  const reactionRef = useRef();
  const tagsRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPost = {
      Userid: idRef.current.value,
      Usertitle: titleRef.current.value,
      Usercontent: contentRef.current.value,
      reaction: reactionRef.current.value,
      Usertags: tagsRef.current.value,
    };
    alert("Post created successfully!");
    addPost(newPost);
    idRef.current.value = "";
    titleRef.current.value = "";
    contentRef.current.value = "";
    reactionRef.current.value = "";
    tagsRef.current.value = "";
    setSelectedTab("Home");
  };

  return (
    <>
      <form className="container mt-4" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="idInput" className="form-label">
            User ID
          </label>
          <input
            type="text"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            ref={idRef}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            title
          </label>
          <input
            type="text"
            className="form-control"
            id="exampleInputPassword1"
            ref={titleRef}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            content
          </label>
          <textarea
            className="form-control"
            id="exampleInputPassword1"
            ref={contentRef}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="reactions" className="form-label">
            Number of reactions
          </label>
          <input
            type="text"
            ref={reactionRef}
            className="form-control"
            id="reactions"
            placeholder="How many people reacted to this post"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="tags" className="form-label">
            Enter your hashtags here
          </label>
          <input
            type="text"
            className="form-control"
            id="tags"
            ref={tagsRef}
            placeholder="Please enter tags using space"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </>
  );
};
export default CreatePost;
