import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";

const EditEpisode = () => {
  const { episodeId } = useParams(); // Fetch the episode ID from the route
  const [formData, setFormData] = useState({
    show: "",
    season: "",
    episode_number: "",
    air_date: "",
    images: {}, // Images will be handled separately
  });
  const [imagePreviews, setImagePreviews] = useState({});
  const [tvShows, setTVShows] = useState([]); // List of TV shows
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Error state
  const [success, setSuccess] = useState(null); // Success message
  const navigate = useNavigate();

  // Fetch the episode details and TV shows
  useEffect(() => {
    const fetchEpisodeDetails = async () => {
      try {
        setLoading(true);
        const [episodeResponse, showsResponse] = await Promise.all([
          adminAxiosInstance.get(`/admin-api/episodes/${episodeId}/`),
          adminAxiosInstance.get("/admin-api/tvshows/"),
        ]);

        const episodeData = episodeResponse.data;

        // Set form data
        setFormData({
          show: episodeData.show,
          season: episodeData.season,
          episode_number: episodeData.episode_number,
          air_date: episodeData.air_date,
          images: {}, // Images handled separately
        });

        // Set TV shows list
        setTVShows(showsResponse.data);

        // Set image previews
        const previews = {};
        for (let i = 1; i <= 6; i++) {
          const imageKey = `image${i}`;
          if (episodeData[imageKey]) {
            previews[imageKey] = episodeData[imageKey]; // Full URL provided by API
          }
        }
        setImagePreviews(previews);
      } catch (err) {
        console.error("Error fetching episode details or TV shows:", err);
        setError("Failed to fetch episode details or TV shows.");
      } finally {
        setLoading(false);
      }
    };

    fetchEpisodeDetails();
  }, [episodeId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (file) {
      setFormData((prevData) => ({
        ...prevData,
        images: { ...prevData.images, [name]: file },
      }));

      // Generate preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prevPreviews) => ({
          ...prevPreviews,
          [name]: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("show", formData.show);
    formDataToSend.append("season", formData.season);
    formDataToSend.append("episode_number", formData.episode_number);
    formDataToSend.append("air_date", formData.air_date);

    // Add files
    Object.keys(formData.images).forEach((key) => {
      formDataToSend.append(key, formData.images[key]);
      console.log('formData.images[key]',formData.images[key]);
    });
    console.log('formData.images',formData.images);
    console.log('formData.episode_number',formData.episode_number);
    try {
      setLoading(true);
      setError(null);

      // Submit form
      await adminAxiosInstance.put(`/admin-api/episodes/${episodeId}/`, formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess("Episode updated successfully!");
      setTimeout(() => {
        navigate("/admin/episodes"); // Redirect to episodes list
      }, 2000);
    } catch (err) {
      console.error("Error updating image banner:", err.response?.data);
      setError("Failed to update episode. Please try again later.");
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
            <h1 className="page-header mb-4">Edit Episode</h1>
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}
                    <form onSubmit={handleSubmit}>
                      {/* TV Show */}
                      <div className="mb-3">
                        <label htmlFor="show" className="form-label">
                          TV Show
                        </label>
                        <select
                          id="show"
                          name="show"
                          value={formData.show}
                          onChange={handleChange}
                          className="form-control"
                          required
                        >
                          <option value="">Select TV Show</option>
                          {tvShows.map((show) => (
                            <option key={show.id} value={show.id}>
                              {show.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Season */}
                      <div className="mb-3">
                        <label htmlFor="season" className="form-label">
                          Season
                        </label>
                        <input
                          type="number"
                          id="season"
                          name="season"
                          value={formData.season}
                          onChange={handleChange}
                          className="form-control"
                          required
                        />
                      </div>

                      {/* Episode Number */}
                      <div className="mb-3">
                        <label htmlFor="episode_number" className="form-label">
                          Episode Number
                        </label>
                        <input
                          type="number"
                          id="episode_number"
                          name="episode_number"
                          value={formData.episode_number}
                          onChange={handleChange}
                          className="form-control"
                          required
                        />
                      </div>

                      {/* Air Date */}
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

                      {/* Images */}
                      {Array.from({ length: 6 }, (_, i) => (
                        <div className="mb-3" key={i}>
                          <label htmlFor={`image${i + 1}`} className="form-label">
                            Image {i + 1}
                          </label>
                          <input
                            type="file"
                            id={`image${i + 1}`}
                            name={`image${i + 1}`}
                            className="form-control"
                            accept="image/*"
                            onChange={handleFileChange}
                          />
                          {imagePreviews[`image${i + 1}`] && (
                            <img
                              src={imagePreviews[`image${i + 1}`]}
                              alt={`Preview ${i + 1}`}
                              className="img-thumbnail mt-2"
                              style={{ maxHeight: "150px" }}
                            />
                          )}
                        </div>
                      ))}

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="btn btn-orange text-white"
                        disabled={loading}
                      >
                        {loading ? "Saving..." : "Update Episode"}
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

export default EditEpisode;
