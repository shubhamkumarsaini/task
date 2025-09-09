import { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  const [profile, setProfile] = useState({
    full_name: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ Fetch profile details
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("access_token");
        const response = await axios.get(`${apiBaseUrl}/profile/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setProfile(response.data);
      } catch (err) {
        setMessage("Failed to load profile. Please login again.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [apiBaseUrl]);

  // ✅ Logout function
  const handleLogout = async () => {
    try {
      const refresh = localStorage.getItem("refresh_token");
      await axios.post(`${apiBaseUrl}/logout/`, { refresh });
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      window.location.href = "/login"; // Redirect to login
    }
  };

  // ✅ Handle input change
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // ✅ Update profile (PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setMessage("");

    try {
      const token = localStorage.getItem("access_token");
      const response = await axios.put(`${apiBaseUrl}/profile/`, profile, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage(response.data.message || "Profile updated successfully!");
      setProfile(response.data.data);
    } catch (err) {
      setMessage("Failed to update profile.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading profile...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex align-items-center justify-content-center bg-light" style={{ minHeight: "100vh" }}>
      <div className="card shadow-lg p-4" style={{ maxWidth: "500px", width: "100%", borderRadius: "15px" }}>
        <h2 className="text-center fw-bold text-primary mb-3">My Profile</h2>
        <p className="text-center text-muted mb-4">View and update your profile details</p>

        {message && (
            <div className="alert alert-info alert-dismissible fade show" role="alert">
                {message}
                <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setMessage("")}
                ></button>
            </div>
            )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              name="full_name"
              value={profile.full_name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your full name"
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your email"
              disabled
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-semibold mb-2"
            disabled={updating}
          >
            {updating ? "Updating..." : "Update Profile"}
          </button>

          {/* ✅ Logout Button */}
          <button
            type="button"
            className="btn btn-danger w-100 py-2 fw-semibold"
            onClick={handleLogout}
          >
            Logout
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
