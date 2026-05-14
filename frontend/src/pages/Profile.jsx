import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { username } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(function() {
    setLoading(true);
    API.get("/posts/user/" + username)
      .then(function({ data }) {
        setProfile(data.user);
        setPosts(data.posts);
      })
      .catch(function(err) {
        console.error(err);
      })
      .finally(function() {
        setLoading(false);
      });
  }, [username]);

  if (loading) return (
    <>
      <Navbar />
      <div className="loading">Loading profile...</div>
    </>
  );

  if (!profile) return (
    <>
      <Navbar />
      <div className="empty">User not found.</div>
    </>
  );

  return (
    <>
      <Navbar />
      <div className="profile-page">
        <div className="profile-header">
          <div className="profile-avatar">
            {profile.username[0].toUpperCase()}
          </div>
          <div className="profile-info">
            <h2>{profile.username}</h2>
            <p>{profile.name}</p>
            <p style={{ marginTop: "0.5rem" }}>{posts.length} posts</p>
            {profile.bio && <p style={{ marginTop: "0.5rem" }}>{profile.bio}</p>}
            {user?.username === username && (
              <button
                className="btn btn-outline"
                style={{ marginTop: "1rem", padding: "0.4rem 1rem" }}
                onClick={function() { navigate("/upload"); }}
              >
                + New Post
              </button>
            )}
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="empty">
            <p>No posts yet.</p>
          </div>
        ) : (
          <div className="profile-grid">
            {posts.map(function(post) {
              return (
                <img
                  key={post._id}
                  src={post.imageUrl}
                  alt="post"
                  className="profile-grid-img"
                  onClick={function() { setSelectedPost(post); }}
                />
              );
            })}
          </div>
        )}

        {selectedPost && (
          <div
            style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 }}
            onClick={function() { setSelectedPost(null); }}
          >
            <div style={{ background: "white", borderRadius: "8px", overflow: "hidden", maxWidth: "500px", width: "90%" }} onClick={function(e) { e.stopPropagation(); }}>
              <img src={selectedPost.imageUrl} alt="post" style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }} />
              <div style={{ padding: "1rem" }}>
                <p style={{ fontWeight: 600 }}>{selectedPost.username}</p>
                <p style={{ marginTop: "0.3rem", fontSize: "0.9rem" }}>{selectedPost.caption}</p>
                <p style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "#8e8e8e" }}>❤️ {selectedPost.likes.length} likes</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Profile;