import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";

const AddEpisode = () => {
  const [formData, setFormData] = useState({
    show: "",
    season: "",
    episode_number: "",
    air_date: "",
    images: {},
  });
  const [imagePreviews, setImagePreviews] = useState({});
  const [tvShows, setTVShows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // Fetch TV shows from API
  useEffect(() => {
    const fetchTVShows = async () => {
      try {
        const response = await adminAxiosInstance.get("/admin-api/tvshows/");
        setTVShows(response.data); // Assuming the API returns an array of TV shows
      } catch (err) {
        console.error("Error fetching TV shows:", err);
        setError("Failed to fetch TV shows. Please try again later.");
      }
    };
    fetchTVShows();
  }, []);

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

    Object.keys(formData.images).forEach((key) => {
      formDataToSend.append(key, formData.images[key]);
    });

    try {
      setLoading(true);
      setError(null);
      const response = await adminAxiosInstance.post("/admin-api/episodes/", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSuccess("Episode added successfully!");
      setTimeout(() => {
        navigate("/admin/episodes"); // Navigate to the episodes list
      }, 2000);
    } catch (err) {
      console.error("Error adding episode:", err);
      setError("Failed to add episode. Please try again later.");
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
            <h1 className="page-header mb-4">Add Episode</h1>
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}
                    <form onSubmit={handleSubmit}>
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
                      <button
                        type="submit"
                        className="btn btn-orange text-white"
                        disabled={loading}
                      >
                        {loading ? "Saving..." : "Add Episode"}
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

export default AddEpisode;
