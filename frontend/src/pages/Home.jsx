import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api";
import { useAuth } from "../context/AuthContext";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState({});
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(function() {
    API.get("/posts/feed")
      .then(function({ data }) {
        setPosts(data);
      })
      .catch(function(err) {
        console.error(err);
      })
      .finally(function() {
        setLoading(false);
      });
  }, []);

  async function handleLike(postId) {
    try {
      const { data } = await API.put("/posts/" + postId + "/like");
      setPosts(posts.map(function(p) {
        return p._id === postId ? data : p;
      }));
    } catch (err) {
      console.error(err);
    }
  }

  async function handleComment(postId) {
    const text = commentText[postId];
    if (!text) return;

    try {
      const { data } = await API.post("/posts/" + postId + "/comment", { text });
      setPosts(posts.map(function(p) {
        return p._id === postId ? data : p;
      }));
      setCommentText({ ...commentText, [postId]: "" });
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <>
      <Navbar />
      <div className="feed-layout">
        {loading ? (
          <div className="loading">Loading feed...</div>
        ) : posts.length === 0 ? (
          <div className="empty">
            <p>No posts yet.</p>
            <button className="btn btn-primary" style={{ marginTop: "1rem", width: "auto", padding: "0.5rem 1.5rem" }} onClick={function() { navigate("/upload"); }}>
              Upload your first post
            </button>
          </div>
        ) : (
          posts.map(function(post) {
            const isLiked = post.likes.includes(user?._id);
            return (
              <div key={post._id} className="post-card">
                <div className="post-header">
                  <div className="post-avatar" onClick={function() { navigate("/profile/" + post.username); }}>
                    {post.username ? post.username[0].toUpperCase() : "?"}
                  </div>
                  <span className="post-username" onClick={function() { navigate("/profile/" + post.username); }}>
                    {post.username}
                  </span>
                </div>

                <img src={post.imageUrl} alt="post" className="post-image" />

                <div className="post-actions">
                  <button className="action-btn" onClick={function() { handleLike(post._id); }}>
                    {isLiked ? "❤️" : "🤍"}
                  </button>
                  <button className="action-btn">💬</button>
                </div>

                <div className="post-likes">
                  {post.likes.length} {post.likes.length === 1 ? "like" : "likes"}
                </div>

                {post.caption && (
                  <div className="post-caption">
                    <span>{post.username}</span>{post.caption}
                  </div>
                )}

                {post.comments.length > 0 && (
                  <div className="post-comments">
                    {post.comments.slice(-2).map(function(c) {
                      return (
                        <div key={c._id} className="comment">
                          <span>{c.username}</span>{c.text}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="comment-form">
                  <input
                    className="comment-input"
                    placeholder="Add a comment..."
                    value={commentText[post._id] || ""}
                    onChange={function(e) {
                      setCommentText({ ...commentText, [post._id]: e.target.value });
                    }}
                  />
                  <button
                    className="comment-submit"
                    disabled={!commentText[post._id]}
                    onClick={function() { handleComment(post._id); }}
                  >
                    Post
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}

export default Home;