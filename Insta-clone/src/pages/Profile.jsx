import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    API.get("/users/me").then(res => setProfile(res.data));
  }, []);

  if (!profile) return null;

  return (
    <div>
      <h2>{profile.username}</h2>
      <p>Followers: {profile.followers.length}</p>
      <p>Following: {profile.following.length}</p>
    </div>
  );
}
