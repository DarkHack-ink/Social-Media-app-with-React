import { createContext, useReducer } from "react";

export const PostListContext = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const postListReducer = (state, action) => {
  switch (action.type) {
    case "ADD_POST":
      return [...state, action.payload];
    case "DELETE_POST":
      return state.filter((post) => post.Userid !== action.payload);
    default:
      break;
  }
  return state;
};

const PostListProvider = ({ children }) => {

  const defaultState = []

  const [postList, dispatchpostList] = useReducer(postListReducer, defaultState);

  const addPost = (newPost) => {
    dispatchpostList({
      type: "ADD_POST",
      payload: newPost,
    });
  };
  const deletePost = (postId) => {
    dispatchpostList({
      type: "DELETE_POST",
      payload: postId,
    });
  };

  return (
    <PostListContext.Provider
      value={{
        postList,
        addPost,
        deletePost,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};
export default PostListProvider;
