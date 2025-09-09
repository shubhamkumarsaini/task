import { useState, useEffect } from "react";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";

const EditAboutUs = () => {
  const [formData, setFormData] = useState({
    page_title: "",
    title: "",
    introduction: "",
    history: "",
    bell_bottom_quote: "",
    mission_statement: "",
    image: {},
    hadding: "",
    description: "",
    mike_f_image: {},
    mike_f_name: "",
    mike_f_role: "",
    mike_f_introduction: "",
    mike_f_history: "",
    mike_f_bell_bottom_quote: "",
    mike_s_image: {},
    mike_s_name: "",
    mike_s_role: "",
    mike_s_introduction: "",
    mike_s_history: "",
    mike_s_bell_bottom_quote: "",
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [mikeFPreview, setMikeFPreview] = useState(null);
  const [mikeSPreview, setMikeSPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch the current AboutUs data
  useEffect(() => {
    const fetchAboutUsDetails = async () => {
      try {
        setLoading(true);
        const response = await adminAxiosInstance.get(`/admin-api/aboutus/`);
        const aboutUsData = response.data;

        // Set form data
        setFormData({
          page_title: aboutUsData.page_title,
          title: aboutUsData.title,
          introduction: aboutUsData.introduction,
          history: aboutUsData.history,
          bell_bottom_quote: aboutUsData.bell_bottom_quote,
          mission_statement: aboutUsData.mission_statement,
          image: aboutUsData.image,
          hadding: aboutUsData.hadding,
          description: aboutUsData.description,
          mike_f_image: aboutUsData.mike_f_image,
          mike_f_name: aboutUsData.mike_f_name,
          mike_f_role: aboutUsData.mike_f_role,
          mike_f_introduction: aboutUsData.mike_f_introduction,
          mike_f_history: aboutUsData.mike_f_history,
          mike_f_bell_bottom_quote: aboutUsData.mike_f_bell_bottom_quote,
          mike_s_image: aboutUsData.mike_s_image,
          mike_s_name: aboutUsData.mike_s_name,
          mike_s_role: aboutUsData.mike_s_role,
          mike_s_introduction: aboutUsData.mike_s_introduction,
          mike_s_history: aboutUsData.mike_s_history,
          mike_s_bell_bottom_quote: aboutUsData.mike_s_bell_bottom_quote,
        });

        // Set image previews
        setImagePreview(aboutUsData.image);
        setMikeFPreview(aboutUsData.mike_f_image);
        setMikeSPreview(aboutUsData.mike_s_image);
      } catch (err) {
        console.error("Error fetching About Us details:", err);
        setError("Failed to fetch About Us details.");
      } finally {
        setLoading(false);
      }
    };

    fetchAboutUsDetails();
  }, []);

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, [fieldName]: file });

      // Generate preview
      const reader = new FileReader();
      reader.onloadend = () => {
        if (fieldName === "image") {
          setImagePreview(reader.result);
        } else if (fieldName === "mike_f_image") {
          setMikeFPreview(reader.result);
        } else if (fieldName === "mike_s_image") {
          setMikeSPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create new FormData object
    const formDataToSend = new FormData();

    // Append image only if it's selected
    if (formData.image && formData.image instanceof File) {
      formDataToSend.append("image", formData.image);
    }
    if (formData.mike_f_image && formData.mike_f_image instanceof File) {
      formDataToSend.append("mike_f_image", formData.mike_f_image);
    }
    if (formData.mike_s_image && formData.mike_s_image instanceof File) {
      formDataToSend.append("mike_s_image", formData.mike_s_image);
    }

    // Always append all text fields
    formDataToSend.append("page_title", formData.page_title);
    formDataToSend.append("title", formData.title);
    formDataToSend.append("introduction", formData.introduction);
    formDataToSend.append("history", formData.history);
    formDataToSend.append("bell_bottom_quote", formData.bell_bottom_quote);
    formDataToSend.append("mission_statement", formData.mission_statement);
    formDataToSend.append("hadding", formData.hadding);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("mike_f_name", formData.mike_f_name);
    formDataToSend.append("mike_f_role", formData.mike_f_role);
    formDataToSend.append("mike_f_introduction", formData.mike_f_introduction);
    formDataToSend.append("mike_f_history", formData.mike_f_history);
    formDataToSend.append("mike_f_bell_bottom_quote", formData.mike_f_bell_bottom_quote);
    formDataToSend.append("mike_s_name", formData.mike_s_name);
    formDataToSend.append("mike_s_role", formData.mike_s_role);
    formDataToSend.append("mike_s_introduction", formData.mike_s_introduction);
    formDataToSend.append("mike_s_history", formData.mike_s_history);
    formDataToSend.append("mike_s_bell_bottom_quote", formData.mike_s_bell_bottom_quote);

    try {
      setLoading(true);
      setError(null);

      // Submit form
      await adminAxiosInstance.put(`/admin-api/aboutus/`, formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess("About Us updated successfully!");
      // Automatically clear success message after a delay
      setTimeout(() => {
        setSuccess(null);
      }, 6000);
    } catch (err) {
      console.error("Error updating About Us:", err.response?.data);
      setError("Failed to update About Us. Please try again later.");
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
            <h1 className="page-header mb-4">Edit About Us</h1>
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <form onSubmit={handleSubmit}>
                      {/* Page Title */}
                      <div className="mb-3">
                        <label htmlFor="page_title" className="form-label">
                          Page Title
                        </label>
                        <input
                          type="text"
                          id="page_title"
                          name="page_title"
                          className="form-control"
                          value={formData.page_title}
                          onChange={handleChange}
                          placeholder="Enter page title"
                        />
                      </div>

                      {/* Title */}
                      <div className="mb-3">
                        <label htmlFor="title" className="form-label">
                          Title
                        </label>
                        <input
                          type="text"
                          id="title"
                          name="title"
                          className="form-control"
                          value={formData.title}
                          onChange={handleChange}
                          placeholder="Enter title"
                        />
                      </div>

                      {/* Introduction */}
                      <div className="mb-3">
                        <label htmlFor="introduction" className="form-label">
                          Introduction
                        </label>
                        <textarea
                          id="introduction"
                          name="introduction"
                          className="form-control"
                          rows="4"
                          value={formData.introduction}
                          onChange={handleChange}
                          placeholder="Enter introduction"
                        />
                      </div>

                      {/* History */}
                      <div className="mb-3">
                        <label htmlFor="history" className="form-label">
                          History
                        </label>
                        <textarea
                          id="history"
                          name="history"
                          className="form-control"
                          rows="4"
                          value={formData.history}
                          onChange={handleChange}
                          placeholder="Enter history"
                        />
                      </div>

                      {/* Bell Bottom Quote */}
                      <div className="mb-3">
                        <label htmlFor="bell_bottom_quote" className="form-label">
                          Bell Bottom Quote
                        </label>
                        <textarea
                          id="bell_bottom_quote"
                          name="bell_bottom_quote"
                          className="form-control"
                          rows="4"
                          value={formData.bell_bottom_quote}
                          onChange={handleChange}
                          placeholder="Enter bell bottom quote"
                        />
                      </div>

                      {/* Mission Statement */}
                      <div className="mb-3">
                        <label htmlFor="mission_statement" className="form-label">
                          Mission Statement
                        </label>
                        <textarea
                          id="mission_statement"
                          name="mission_statement"
                          className="form-control"
                          rows="4"
                          value={formData.mission_statement}
                          onChange={handleChange}
                          placeholder="Enter mission statement"
                        />
                      </div>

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
                          onChange={(e) => handleFileChange(e, "image")}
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

                      {/* Heading */}
                      <div className="mb-3">
                        <label htmlFor="hadding" className="form-label">
                          Heading
                        </label>
                        <input
                          type="text"
                          id="hadding"
                          name="hadding"
                          className="form-control"
                          value={formData.hadding}
                          onChange={handleChange}
                          placeholder="Enter heading"
                        />
                      </div>

                      {/* Description */}
                      <div className="mb-3">
                        <label htmlFor="description" className="form-label">
                          Description
                        </label>
                        <textarea
                          id="description"
                          name="description"
                          className="form-control"
                          rows="4"
                          value={formData.description}
                          onChange={handleChange}
                          placeholder="Enter description"
                        />
                      </div>

                      {/* Mike F */}
                      <div className="mb-3">
                        <label htmlFor="mike_f_image" className="form-label">
                          Mike F Image
                        </label>
                        <input
                          type="file"
                          id="mike_f_image"
                          name="mike_f_image"
                          className="form-control"
                          accept="image/*"
                          onChange={(e) => handleFileChange(e, "mike_f_image")}
                        />
                        {mikeFPreview && (
                          <img
                            src={mikeFPreview}
                            alt="Mike F Preview"
                            className="img-thumbnail mt-2"
                            style={{ maxHeight: "150px" }}
                          />
                        )}
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_f_name" className="form-label">
                          Mike F Name
                        </label>
                        <input
                          type="text"
                          id="mike_f_name"
                          name="mike_f_name"
                          className="form-control"
                          value={formData.mike_f_name}
                          onChange={handleChange}
                          placeholder="Enter Mike F name"
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_f_role" className="form-label">
                          Mike F Role
                        </label>
                        <input
                          type="text"
                          id="mike_f_role"
                          name="mike_f_role"
                          className="form-control"
                          value={formData.mike_f_role}
                          onChange={handleChange}
                          placeholder="Enter Mike F role"
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_f_introduction" className="form-label">
                          Mike F Introduction
                        </label>
                        <textarea
                          id="mike_f_introduction"
                          name="mike_f_introduction"
                          className="form-control"
                          rows="4"
                          value={formData.mike_f_introduction}
                          onChange={handleChange}
                          placeholder="Enter Mike F introduction"
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_f_history" className="form-label">
                          Mike F History
                        </label>
                        <textarea
                          id="mike_f_history"
                          name="mike_f_history"
                          className="form-control"
                          rows="4"
                          value={formData.mike_f_history}
                          onChange={handleChange}
                          placeholder="Enter Mike F history"
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_f_bell_bottom_quote" className="form-label">
                          Mike F Bell Bottom Quote
                        </label>
                        <textarea
                          id="mike_f_bell_bottom_quote"
                          name="mike_f_bell_bottom_quote"
                          className="form-control"
                          rows="4"
                          value={formData.mike_f_bell_bottom_quote}
                          onChange={handleChange}
                          placeholder="Enter Mike F bell bottom quote"
                        />
                      </div>

                      {/* Mike S */}
                      <div className="mb-3">
                        <label htmlFor="mike_s_image" className="form-label">
                          Mike S Image
                        </label>
                        <input
                          type="file"
                          id="mike_s_image"
                          name="mike_s_image"
                          className="form-control"
                          accept="image/*"
                          onChange={(e) => handleFileChange(e, "mike_s_image")}
                        />
                        {mikeSPreview && (
                          <img
                            src={mikeSPreview}
                            alt="Mike S Preview"
                            className="img-thumbnail mt-2"
                            style={{ maxHeight: "150px" }}
                          />
                        )}
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_s_name" className="form-label">
                          Mike S Name
                        </label>
                        <input
                          type="text"
                          id="mike_s_name"
                          name="mike_s_name"
                          className="form-control"
                          value={formData.mike_s_name}
                          onChange={handleChange}
                          placeholder="Enter Mike S name"
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_s_role" className="form-label">
                          Mike S Role
                        </label>
                        <input
                          type="text"
                          id="mike_s_role"
                          name="mike_s_role"
                          className="form-control"
                          value={formData.mike_s_role}
                          onChange={handleChange}
                          placeholder="Enter Mike S role"
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_s_introduction" className="form-label">
                          Mike S Introduction
                        </label>
                        <textarea
                          id="mike_s_introduction"
                          name="mike_s_introduction"
                          className="form-control"
                          rows="4"
                          value={formData.mike_s_introduction}
                          onChange={handleChange}
                          placeholder="Enter Mike S introduction"
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_s_history" className="form-label">
                          Mike S History
                        </label>
                        <textarea
                          id="mike_s_history"
                          name="mike_s_history"
                          className="form-control"
                          rows="4"
                          value={formData.mike_s_history}
                          onChange={handleChange}
                          placeholder="Enter Mike S history"
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="mike_s_bell_bottom_quote" className="form-label">
                          Mike S Bell Bottom Quote
                        </label>
                        <textarea
                          id="mike_s_bell_bottom_quote"
                          name="mike_s_bell_bottom_quote"
                          className="form-control"
                          rows="4"
                          value={formData.mike_s_bell_bottom_quote}
                          onChange={handleChange}
                          placeholder="Enter Mike S bell bottom quote"
                        />
                      </div>

                      {/* Submit Button */}
                      <div className="mb-3">
                        <button
                          type="submit"
                          className="btn btn-orange text-white"
                          disabled={loading}
                        >
                          {loading ? "Saving..." : "Update AboutUs"}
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

export default EditAboutUs;
