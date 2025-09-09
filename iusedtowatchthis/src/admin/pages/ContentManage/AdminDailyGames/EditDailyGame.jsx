import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import Loader from "../../../../shared/components/Loader";

const EditDailyGame = () => {
  const { id } = useParams(); // Get the game ID from the URL
  const navigate = useNavigate();
  const [date, setDate] = useState("");
  const [episode, setEpisode] = useState("");
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch daily game details and episode list
  useEffect(() => {
    const fetchDailyGame = async () => {
      try {
        setLoading(true);
        const [gameResponse, episodesResponse] = await Promise.all([
          adminAxiosInstance.get(`/admin-api/daily-games/${id}/`),
          adminAxiosInstance.get("/admin-api/episodes/"),
        ]);

        setDate(gameResponse.data.date);
        setEpisode(gameResponse.data.episode);
        setEpisodes(episodesResponse.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Error fetching data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchDailyGame();
  }, [id]);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await adminAxiosInstance.put(`/admin-api/daily-games/${id}/`, {
        date,
        episode: episode,
      });
      alert("Daily game updated successfully!");
      navigate("/admin/daily-games");
    } catch (err) {
      console.error("Error updating daily game:", err);
      alert("Failed to update daily game. Please try again later.");
    }
  };

  // if (loading)
  //   return (
  //     <div className="loading">
  //       <div className="spinner-border text-primary" role="status">
  //         <span className="visually-hidden">Loading...</span>
  //       </div>
  //     </div>
  //   );

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <>
      <AdminHeader />
      <div className="main-container">
        <AdminSidebar />
        {loading && <Loader />}
        <div className="main container">
          <div id="content" className="app-content">
            <h1 className="page-header mb-4">Edit Daily Game</h1>
            <div className="row">
              <div className="col-md-8">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="date" className="form-label">
                          Date
                        </label>
                        <input
                          type="date"
                          id="date"
                          className="form-control"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="episode" className="form-label">
                          Episode
                        </label>
                        <select
                          id="episode"
                          className="form-control"
                          value={episode}
                          onChange={(e) => setEpisode(e.target.value)}
                          required
                        >
                          <option value="" disabled>
                            Select an episode
                          </option>
                          {episodes.map((ep) => (
                            <option key={ep.id} value={ep.id}>
                              {ep.show_title} - Season {ep.season}, Episode {ep.episode_number}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="d-flex justify-content-end">
                        <button type="submit" className="btn btn-success me-2">
                          Save Changes
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => navigate("/admin/daily-games")}
                        >
                          Cancel
                        </button>
                      </div>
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

export default EditDailyGame;
