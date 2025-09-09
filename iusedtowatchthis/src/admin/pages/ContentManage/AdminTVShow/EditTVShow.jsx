import { useEffect, useState } from "react";
import { useParams } from "react-router";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";

const EditTVShow = () => {
  const { id } = useParams();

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

  // Fetch genres and TV show data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch genres
        const genresResponse = await adminAxiosInstance.get("/admin-api/genres/");
        setGenres(genresResponse.data);

        // Fetch TV show details
        const tvShowResponse = await adminAxiosInstance.get(
          `/admin-api/tvshows/${id}/`
        );
        const { title, description, genre, air_date } = tvShowResponse.data;

        setFormData({
          title,
          description,
          genre,
          air_date,
        });
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to fetch data. Please try again later.");
      }
    };

    fetchData();
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      await adminAxiosInstance.put(`/admin-api/tvshows/${id}/`, formData);

      setSuccess("TV Show updated successfully!");

      // Refetch the updated data
      const updatedData = await adminAxiosInstance.get(
        `/admin-api/tvshows/${id}/`
      );
      const { title, description, genre, air_date } = updatedData.data;

      setFormData({
        title,
        description,
        genre,
        air_date,
      });

      // Automatically clear success message after a delay
      setTimeout(() => {
        setSuccess(null);
      }, 6000);
    } catch (err) {
      console.error("Error updating TV Show:", err);
      setError("Failed to update TV Show. Please try again later.");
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
            <h1 className="page-header mb-4">Edit TV Show</h1>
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
                        {loading ? "Updating..." : "Update TV Show"}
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

export default EditTVShow;
