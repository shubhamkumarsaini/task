import { useState, useEffect } from "react";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";

const EditImageBanner = () => {
  const [formData, setFormData] = useState({ image: {}, url: "" });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const fetchImageBannerDetails = async () => {
      try {
        setLoading(true);
        const response = await adminAxiosInstance.get(`/admin-api/bannerimage/`);
        const bannerData = response.data;

        // Set form data
        setFormData({ image: bannerData.image, url: bannerData.url });

        // Set image preview
        setImagePreview(bannerData.image);
      } catch (err) {
        console.error("Error fetching image banner details:", err);
        setError("Failed to fetch image banner details.");
      } finally {
        setLoading(false);
      }
    };

    fetchImageBannerDetails();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });

      // Generate preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = (e) => {
    setFormData({ ...formData, url: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // Create new FormData object
    const formDataToSend = new FormData();
  
    // Append image only if it's selected
    if (formData.image && formData.image instanceof File) {
      formDataToSend.append("image", formData.image);
    }
  
    // Always append URL field
    formDataToSend.append("url", formData.url);
  
    try {
      setLoading(true);
      setError(null);
  
      // Submit form
      await adminAxiosInstance.put(`/admin-api/bannerimage/`, formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });
  
      setSuccess("Image banner updated successfully!");
      // Automatically clear success message after a delay
      setTimeout(() => {
        setSuccess(null);
      }, 6000);
    } catch (err) {
      console.error("Error updating image banner:", err.response?.data);
      setError("Failed to update image banner. Please try again later.");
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
            <h1 className="page-header mb-4">Edit Image Banner</h1>
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <form onSubmit={handleSubmit}>
                      {/* Image */}
                      <div className="mb-3">
                        <label htmlFor="image" className="form-label">
                          Banner Image
                        </label>
                        <input
                          type="file"
                          id="image"
                          name="image"
                          className="form-control"
                          accept="image/*"
                          onChange={handleFileChange}
                        />
                        {imagePreview && (
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="img-thumbnail mt-2"
                            style={{ maxHeight: "150px" }}
                          />
                        )}
                      </div>

                      {/* URL */}
                      <div className="mb-3">
                        <label htmlFor="url" className="form-label">
                          Banner URL
                        </label>
                        <input
                          type="url"
                          id="url"
                          name="url"
                          className="form-control"
                          value={formData.url}
                          onChange={handleUrlChange}
                          placeholder="Enter URL"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="btn btn-orange text-white"
                        disabled={loading}
                      >
                        {loading ? "Saving..." : "Update Banner"}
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

export default EditImageBanner;





