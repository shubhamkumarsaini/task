import { useEffect, useState } from "react";
import { Link } from "react-router";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import Loader from "../../../../shared/components/Loader";

const AdminArticle = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const response = await adminAxiosInstance.get("/admin-api/articles/");
        setArticles(response.data);
      } catch (err) {
        console.error("Error fetching articles:", err);
        setError("Error fetching articles. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const handleDelete = async (articleId) => {
    if (window.confirm("Are you sure you want to delete this article?")) {
      try {
        await adminAxiosInstance.delete(`/admin-api/articles/${articleId}/`);
        setArticles(articles.filter((article) => article.id !== articleId));
      } catch (err) {
        console.error("Error deleting article:", err);
        alert("Failed to delete article. Please try again later.");
      }
    }
  };

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <>
      <AdminHeader />
      <div className="main-container">
        <AdminSidebar />
        <div className="main container">
          {loading && <Loader />}
          <div id="content" className="app-content">
            <h1 className="page-header mb-4">Articles</h1>
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Articles List</h5>
                    <Link to="/admin/add-article" className="btn btn-orange text-white">
                      Add Article
                    </Link>
                  </div>
                  <div className="card-body p-0">
                    <table className="table table-striped table-hover m-0">
                      <thead className="table-dark">
                        <tr>
                          <th>#</th>
                          <th>Title</th>
                          <th>Category</th>
                          <th>Publication Date</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {articles.length > 0 ? (
                          articles.map((article, index) => (
                            <tr key={article.id}>
                              <td>{index + 1}</td>
                              <td>{article.title}</td>
                              <td>{article.category}</td>
                              <td>{article.publication_date}</td>
                              
                              <td>
                                <Link to={`/admin/edit-article/${article.id}`}>
                                  <i className="fa fa-edit fa-solid fa-lg" style={{ color: "green" }}></i>
                                </Link>
                                <span className="mx-2" onClick={() => handleDelete(article.id)}>
                                  <i className="fa fa-trash-alt fa-solid fa-lg" style={{ color: "red" }}></i>
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="5" className="text-center py-3">
                              No articles available.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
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

export default AdminArticle;


