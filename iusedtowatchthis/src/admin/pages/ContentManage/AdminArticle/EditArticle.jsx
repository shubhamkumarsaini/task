import { useEffect, useState } from "react";
import { useNavigate,useParams } from "react-router";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";

const EditArticle = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "",
    publish_date: "",
    image: null, // Image state
  });
  const [imagePreview, setImagePreview] = useState(null); // Image preview state
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // Fetch categories and article data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories
        const categoriesResponse = await adminAxiosInstance.get("/admin-api/articlecategory/");
        setCategories(categoriesResponse.data);
  
        // Fetch article details
        const articleResponse = await adminAxiosInstance.get(`/admin-api/articles/${id}/`);
        const { title, content, category, publication_date, image } = articleResponse.data;
  
        setFormData({
          title,
          content,
          category,
          publish_date: publication_date, // Directly use the publication_date from API
          image: image || null, // Store image data if available
        });
  
        // Set the image preview if the article has an image
        if (image) {
          setImagePreview(image);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to fetch data. Please try again later.");
      }
    };
  
    fetchData();
  }, [id]);
  

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData({
        ...formData,
        image: files[0], // Update the image state with the selected file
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

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataToSubmit = new FormData();
    dataToSubmit.append("title", formData.title);
    dataToSubmit.append("content", formData.content);
    dataToSubmit.append("category", formData.category);
    dataToSubmit.append("publish_date", formData.publish_date);

    if (formData.image && formData.image instanceof File) {
      dataToSubmit.append("image", formData.image);
    }

    try {
      setLoading(true);
      setError(null);

      await adminAxiosInstance.put(`/admin-api/articles/${id}/`, dataToSubmit);

      setSuccess("Article updated successfully!");

      // Refetch the updated data
      const updatedData = await adminAxiosInstance.get(`/admin-api/articles/${id}/`);
      const { title, content, category, publish_date, image } = updatedData.data;

      setFormData({
        title,
        content,
        category,
        publish_date,
        image,
      });

      // Automatically clear success message after a delay
      setTimeout(() => {
        navigate("/admin/article"); // Redirect to episodes list
      }, 2000);
    } catch (err) {
      console.error("Error updating article:", err);
      setError("Failed to update article. Please try again later.");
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
            <h1 className="page-header mb-4">Edit Article</h1>
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}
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

                      {/* Image upload */}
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
                        {imagePreview && (
                          <div className="mt-3">
                            <img
                              src={imagePreview}
                              alt="Image Preview"
                              className="img-fluid"
                              style={{ maxHeight: "200px", objectFit: "cover" }}
                            />
                          </div>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="btn btn-orange text-white"
                        disabled={loading}
                      >
                        {loading ? "Updating..." : "Update Article"}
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

export default EditArticle;
