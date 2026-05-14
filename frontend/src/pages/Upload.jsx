import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api";

function Upload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!image) {
      setError("Please select an image");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("caption", caption);

      await API.post("/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <div className="upload-page">
        <div className="upload-card">
          <h2>Create new post</h2>

          {error && <div className="error-msg">{error}</div>}

          {preview ? (
            <img src={preview} alt="preview" className="upload-preview" />
          ) : (
            <div className="upload-area" onClick={function() { document.getElementById("fileInput").click(); }}>
              <p style={{ fontSize: "3rem" }}>📷</p>
              <p>Click to select a photo</p>
            </div>
          )}

          <input
            id="fileInput"
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleImageChange}
          />

          {preview && (
            <p
              style={{ textAlign: "center", color: "#0095f6", cursor: "pointer", marginBottom: "1rem", fontSize: "0.85rem" }}
              onClick={function() { document.getElementById("fileInput").click(); }}
            >
              Change photo
            </p>
          )}

          <div className="form-group">
            <input
              type="text"
              placeholder="Write a caption..."
              value={caption}
              onChange={function(e) { setCaption(e.target.value); }}
            />
          </div>

          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? "Uploading..." : "Share"}
          </button>
        </div>
      </div>
    </>
  );
}

export default Upload;