import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";

const AddDailyGame = () => {
  const [formData, setFormData] = useState({
    date: "",
    episode: "",
  });
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // Fetch episodes from API
  useEffect(() => {
    const fetchEpisodes = async () => {
      try {
        const response = await adminAxiosInstance.get("/admin-api/episodes/");
        setEpisodes(response.data); // Assuming the API returns an array of episodes
      } catch (err) {
        console.error("Error fetching episodes:", err);
        setError("Failed to fetch episodes. Please try again later.");
      }
    };
    fetchEpisodes();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await adminAxiosInstance.post("/admin-api/daily-games/", formData);
      setSuccess("Daily game added successfully!");
      setTimeout(() => {
        navigate("/admin/daily-games");
      }, 2000);
    } catch (err) {
      console.error("Error adding daily game:", err);
      setError("Failed to add daily game. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AdminHeader />
      <div className="main-container">
        <AdminSidebar />
        <div className="main container">
          <div id="content" className="app-content">
            <h1 className="page-header mb-4">Add Daily Game</h1>
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="date" className="form-label">
                          Date
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="episode" className="form-label">
                          Episode
                        </label>
                        <select
                          id="episode"
                          name="episode"
                          value={formData.episode}
                          onChange={handleChange}
                          className="form-control"
                          required
                        >
                          <option value="">Select Episode</option>
                          {episodes.map((ep) => (
                            <option key={ep.id} value={ep.id}>
                              {ep.show_title} (Season {ep.season}, Episode {ep.episode_number})
                            </option>
                          ))}
                        </select>
                      </div>
                      <button type="submit" className="btn btn-orange text-white" disabled={loading}>
                        {loading ? "Saving..." : "Add Daily Game"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddDailyGame;
