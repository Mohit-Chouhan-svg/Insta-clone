import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    API.get(`/posts/${id}`).then(res => setPost(res.data));
  }, []);

  if (!post) return null;

  return (
    <div>
      <img src={post.imageUrl} />
      <p>{post.caption}</p>
    </div>
  );
}
