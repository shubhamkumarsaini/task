import { useState, useEffect } from "react";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";
import JoditEditor from "jodit-react";

const EditPopupInstruction = () => {
  const [formData, setFormData] = useState({
    title: "",
    content: "", // content to be edited in Jodit Editor
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch the current popup instruction data
  useEffect(() => {
    const fetchPopupInstruction = async () => {
      try {
        setLoading(true);
        const response = await adminAxiosInstance.get(`/admin-api/popupinstruction/`);
        const popupData = response.data;

        setFormData({
          title: popupData.title,
          content: popupData.content, // Populating content for Jodit Editor
        });
      } catch (err) {
        console.error("Error fetching popup instruction details:", err);
        setError("Failed to fetch popup instruction details.");
      } finally {
        setLoading(false);
      }
    };

    fetchPopupInstruction();
  }, []);

  const handleChange = (newContent) => {
    setFormData({ ...formData, content: newContent }); // Update content when editor changes
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("content", formData.content); // Updating content

    try {
      setLoading(true);
      setError(null);

      await adminAxiosInstance.put(`/admin-api/popupinstruction/`, formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess("Popup instruction updated successfully!");
      setTimeout(() => setSuccess(null), 6000);
    } catch (err) {
      console.error("Error updating popup instruction:", err.response?.data);
      setError("Failed to update popup instruction. Please try again later.");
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
            <h1 className="page-header mb-4">Edit Popup Instruction</h1>
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <form onSubmit={handleSubmit}>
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
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="Enter title"
                        />
                      </div>

                      {/* Content (Jodit Editor) */}
                      <div className="mb-3">
                        <label htmlFor="content" className="form-label">
                          Content
                        </label>
                        <JoditEditor
                          value={formData.content}
                          onBlur={handleChange}
                          config={{
                            readonly: false, // Set to true if you want a read-only editor
                            toolbarButtonSize: "small",
                            height: 350,
                          }}
                        />
                      </div>

                      {/* Submit Button */}
                      <div className="text-end">
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                          {loading ? "Updating..." : "Update"}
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

export default EditPopupInstruction;
