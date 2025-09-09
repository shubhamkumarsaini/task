import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";

const AddEditGenre = () => {
  const { id } = useParams(); // Get genre ID from the URL (for editing)
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch genre data for editing if an ID is present
  useEffect(() => {
    if (id) {
      const fetchGenre = async () => {
        try {
          setLoading(true);
          const response = await adminAxiosInstance.get(`/admin-api/genres/${id}/`);
          setFormData({ name: response.data.name });
        } catch (err) {
          console.error("Error fetching genre:", err);
          setError("Failed to fetch genre. Please try again later.");
        } finally {
          setLoading(false);
        }
      };

      fetchGenre();
    }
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
      if (id) {
        await adminAxiosInstance.put(`/admin-api/genres/${id}/`, formData);
        setSuccess("Genre updated successfully!");
      } else {
        await adminAxiosInstance.post("/admin-api/genres/", formData);
        setSuccess("Genre added successfully!");
      }
      setTimeout(() => {
        navigate("/admin/genres");
      }, 2000);
    } catch (err) {
      console.error("Error saving genre:", err);
      setError("Failed to save genre. Please try again later.");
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
            <h1 className="page-header mb-4">{id ? "Edit Genre" : "Add Genre"}</h1>
            <div className="row">
              <div className="col-md-6">
                <div className="card shadow-sm">
                  <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="name" className="form-label">
                          Genre Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Enter genre name"
                          required
                        />
                      </div>
                      <button type="submit" className="btn btn-success" disabled={loading}>
                        {loading ? "Saving..." : id ? "Update Genre" : "Add Genre"}
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary ms-2"
                        onClick={() => navigate("/admin/genres")}
                      >
                        Cancel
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

export default AddEditGenre;
