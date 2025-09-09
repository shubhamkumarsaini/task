import { useEffect, useState } from "react";
import { Link } from "react-router";  // Corrected the import to react-router-dom
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import Loader from "../../../../shared/components/Loader";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";

const AdminArticleCategory = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true);
                const response = await adminAxiosInstance.get("/admin-api/articlecategory/");
                setCategories(response.data);
            } catch (err) {
                console.error("Error fetching categories:", err);
                setError("Error fetching categories. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const handleDelete = async (categoryId) => {
        if (window.confirm("Are you sure you want to delete this category?")) {
            try {
                await adminAxiosInstance.delete(`/admin-api/articlecategory/${categoryId}/`);
                setCategories(categories.filter((category) => category.id !== categoryId));
            } catch (err) {
                console.error("Error deleting category:", err);
                alert("Failed to delete category. Please try again later.");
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
                        <h1 className="page-header mb-4">Article Categories</h1>
                        <div className="d-flex justify-content-end mb-3">
                            <Link to="/admin/add-articlecategory" className="btn btn-orange text-white">
                                Add Category
                            </Link>
                        </div>
                        <div className="row">
                            {categories.length > 0 ? (
                                categories.map((category) => (
                                    <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={category.id}>
                                        <div className="card shadow-sm h-100">
                                            <div className="card-body d-flex flex-column justify-content-between">
                                                <h5 className="card-title text-center text-primary">{category.name}</h5>
                                                <div className="mt-3 d-flex justify-content-center">
                                                    <Link
                                                        to={`/admin/edit-articlecategory/${category.id}`}
                                                        className="btn btn-success btn-sm me-2"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(category.id)}
                                                        className="btn btn-danger btn-sm"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-12">
                                    <div className="alert alert-warning text-center">
                                        No Categories available.
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminArticleCategory;
