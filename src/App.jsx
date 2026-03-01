import Header from "./Components/Header.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "./Components/Footer.jsx";
import SideBar from "./Components/Sidebar.jsx";
import "./App.css";
import CreatePost from "./Components/CreatePost.jsx";
import { useState } from "react";
import PostList from "./Components/PostList.jsx";
import PostListProvider from "./Store/PostListProvider.jsx";

function App() {
  const [selectedTab, setSelectedTab] = useState("");

  return (
    <>
      <PostListProvider>
        <div className="App-container">
          <SideBar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
          <div className="content" style={{ width: "100%" }}>
            <Header />
            {selectedTab === "Create Post" ? <CreatePost setSelectedTab={setSelectedTab} /> : <PostList />}
            <Footer />
          </div>
        </div>
      </PostListProvider>
    </>
  );
}

export default App;
