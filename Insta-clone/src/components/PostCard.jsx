import { useState } from "react";

export default function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes.length);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  return (
    <div
      style={{
        background: "#1e1e1e",
        padding: "16px",
        marginBottom: "20px",
        borderRadius: "12px",
        color: "white",
      }}
    >
      <h4>{post.user.username}</h4>

      <img
        src={post.imageUrl}
        alt="post"
        style={{ width: "100%", borderRadius: "8px" }}
      />

      <p>{post.caption}</p>

      <button onClick={handleLike}>
        ❤️ Like ({likes})
      </button>

      <div>
        {post.comments.map((c, i) => (
          <p key={i}>
            <b>{c.user.username}</b>: {c.text}
          </p>
        ))}
      </div>
    </div>
  );
}
