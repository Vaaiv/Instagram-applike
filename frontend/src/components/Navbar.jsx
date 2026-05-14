import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  async function handleSearch(e) {
    setQuery(e.target.value);
    if (e.target.value.length < 1) {
      setResults([]);
      return;
    }
    try {
      const { data } = await API.get("/posts/search?query=" + e.target.value);
      setResults(data);
    } catch (error) {
      console.error(error);
    }
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">Instagram</Link>

      <div style={{ position: "relative" }}>
        <div className="navbar-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search users..."
            value={query}
            onChange={handleSearch}
          />
        </div>

        {results.length > 0 && (
          <div className="search-results">
            {results.map(function(u) {
              return (
                <Link
                  key={u._id}
                  to={"/profile/" + u.username}
                  className="search-result-item"
                  onClick={function() { setResults([]); setQuery(""); }}
                >
                  <div className="search-result-avatar">
                    {u.username[0].toUpperCase()}
                  </div>
                  <div className="search-result-info">
                    <p>{u.username}</p>
                    <span>{u.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <div className="navbar-right">
        <Link to="/">🏠</Link>
        <Link to="/upload">➕</Link>
        <Link to={"/profile/" + user?.username}>👤</Link>
        <button className="btn btn-outline" onClick={handleLogout} style={{ padding: "0.3rem 0.8rem", fontSize: "0.85rem" }}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;