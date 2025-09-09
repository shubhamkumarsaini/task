import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";

const AddTVShow = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    genre: "",
    air_date: "",
  });

  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // Fetch genres from API
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await adminAxiosInstance.get("/admin-api/genres/");
        setGenres(response.data); // Assuming the API returns an array of genres
      } catch (err) {
        console.error("Error fetching genres:", err);
        setError("Failed to fetch genres. Please try again later.");
      }
    };
    fetchGenres();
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
      await adminAxiosInstance.post(
        "/admin-api/tvshows/",
        formData
      );
      setSuccess("TV Show added successfully!");
      setTimeout(() => {
        navigate("/admin/tvshow"); // Navigate back to the TV Shows list
      }, 2000);
    } catch (err) {
      console.error("Error adding TV Show:", err);
      setError("Failed to add TV Show. Please try again later.");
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
            <h1 className="page-header mb-4">Add TV Show</h1>
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && (
                      <div className="alert alert-success">{success}</div>
                    )}
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="title" className="form-label">
                          Title
                        </label>
                        <input
                          type="text"
                          id="title"
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="description" className="form-label">
                          Description
                        </label>
                        <textarea
                          id="description"
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          className="form-control"
                          rows="4"
                          required
                        ></textarea>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="genre" className="form-label">
                          Genre
                        </label>
                        <select
                          id="genre"
                          name="genre"
                          value={formData.genre}
                          onChange={handleChange}
                          className="form-control"
                          required
                        >
                          <option value="">Select Genre</option>
                          {genres.map((genre) => (
                            <option key={genre.id} value={genre.id}>
                              {genre.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="air_date" className="form-label">
                          Air Date
                        </label>
                        <input
                          type="date"
                          id="air_date"
                          name="air_date"
                          value={formData.air_date}
                          onChange={handleChange}
                          className="form-control"
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        className="btn btn-orange text-white"
                        disabled={loading}
                      >
                        {loading ? "Saving..." : "Add TV Show"}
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

export default AddTVShow;
