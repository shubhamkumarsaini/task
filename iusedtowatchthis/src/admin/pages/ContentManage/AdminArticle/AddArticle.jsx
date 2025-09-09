import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";

const AddArticle = () => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "",
    image: null,
    publication_date: "",
  });
  const [imagePreview, setImagePreview] = useState(null); // State for image preview
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await adminAxiosInstance.get("/admin-api/articlecategory/");
        setCategories(response.data); // Assuming the API returns an array of categories
      } catch (err) {
        console.error("Error fetching categories:", err);
        setError("Failed to fetch categories. Please try again later.");
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData({
        ...formData,
        [name]: files[0], // Handle the image file
      });
      
      // Create an image preview
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result); // Set image preview as base64 string
      };
      if (file) {
        reader.readAsDataURL(file);
      }
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSubmit = new FormData();
    formDataToSubmit.append("title", formData.title);
    formDataToSubmit.append("content", formData.content);
    formDataToSubmit.append("category", formData.category);
    formDataToSubmit.append("publication_date", formData.publication_date);
    if (formData.image) {
      formDataToSubmit.append("image", formData.image); // Add image if exists
    }

    try {
      setLoading(true);
      setError(null);
       await adminAxiosInstance.post(
        "/admin-api/articles/",
        formDataToSubmit
      );
      setSuccess("Article added successfully!");
      setTimeout(() => {
        navigate("/admin/articles"); // Navigate back to the Articles list
      }, 2000);
    } catch (err) {
      console.error("Error adding article:", err);
      setError("Failed to add article. Please try again later.");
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
            <h1 className="page-header mb-4">Add Article</h1>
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
                        <label htmlFor="content" className="form-label">
                          Content
                        </label>
                        <textarea
                          id="content"
                          name="content"
                          value={formData.content}
                          onChange={handleChange}
                          className="form-control"
                          rows="6"
                          required
                        ></textarea>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="category" className="form-label">
                          Category
                        </label>
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className="form-control"
                          required
                        >
                          <option value="">Select Category</option>
                          {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="publish_date" className="form-label">
                          Publish Date
                        </label>
                        <input
                          type="date"
                          id="publish_date"
                          name="publish_date"
                          value={formData.publish_date}
                          onChange={handleChange}
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="image" className="form-label">
                          Image
                        </label>
                        <input
                          type="file"
                          id="image"
                          name="image"
                          onChange={handleChange}
                          className="form-control"
                        />
                        {/* Display image preview if exists */}
                        {imagePreview && (
                          <div className="mt-3">
                            <img
                              src={imagePreview}
                              alt="Preview"
                            className="img-thumbnail mt-2"
                            style={{ maxHeight: "150px" }}
                            />
                          </div>
                        )}
                      </div>
                      <button
                        type="submit"
                        className="btn btn-orange text-white"
                        disabled={loading}
                      >
                        {loading ? "Saving..." : "Add Article"}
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

export default AddArticle;
