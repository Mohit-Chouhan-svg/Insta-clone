import { useState } from "react";
import API from "../api/axios";

export default function CreatePost() {
  const [post, setPost] = useState({ imageUrl: "", caption: "" });

  const submit = async () => {
    await API.post("/posts", post);
    alert("Post Created");
  };

  return (
    <div>
      <input placeholder="Image URL"
        onChange={(e)=>setPost({...post,imageUrl:e.target.value})}/>
      <input placeholder="Caption"
        onChange={(e)=>setPost({...post,caption:e.target.value})}/>
      <button onClick={submit}>Post</button>
    </div>
  );
}
