import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    setPosts([
      {
        _id: "1",
        imageUrl: "https://picsum.photos/500/400",
        caption: "My first post",
        likes: [1, 2],
        user: { username: "mohit" },
        comments: [{ user: { username: "rahul" }, text: "Nice!" }],
      },
    ]);
  }, []);

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div style={{ width: "420px", marginTop: "20px" }}>
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
}
