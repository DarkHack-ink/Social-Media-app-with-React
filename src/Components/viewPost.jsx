import { AiFillDelete } from "react-icons/ai";
import { useContext } from "react";
import { PostListContext } from "../Store/PostListProvider.jsx";

const ViewPost = ({ title, content, Userid, Usertags, reaction  }) => {

  const { deletePost } = useContext(PostListContext);

  const handleClick = () => {
    console.log("Delete post with id:", Userid);
    alert(`Are you sure you want to delete post with id: ${Userid}?`);
    deletePost(Userid);
  };

  return (
    <div
      className="card"
      id={Userid}
      style={{ width: "18rem", margin: "10px" }}
    >
      {/* <img src="..." className="card-img-top" alt="..." /> */}
      <span
        onClick={handleClick}
        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
      >
        <AiFillDelete />
        <span className="visually-hidden">unread messages</span>
      </span>
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{content}</p>

        {Usertags.split("  ").map((tag) => (
          <span key={tag} className="badge text-bg-primary hashtag me-1">
            {tag}
          </span>
        ))}
        <div className="alert alert-success reactions reactionBox" role="alert">
          This post has been reacted by {reaction} people.
        </div>
      </div>
    </div>
  );
};
export default ViewPost;
