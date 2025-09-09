import { useEffect, useState } from "react";
import { Link } from "react-router";

// import axios from "axios";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import Loader from "../../../../shared/components/Loader";

const AdminGenre = () => {
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchGenres = async () => {
            try {
                setLoading(true);
                const response = await adminAxiosInstance.get(
                    "/admin-api/genres/"
                );
                setGenres(response.data);
            } catch (err) {
                console.error("Error fetching Genres:", err);
                setError("Error fetching Genres. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchGenres();
    }, []);

    const handleDelete = async (genreId) => {
        if (window.confirm("Are you sure you want to delete this Genre?")) {
            try {
                await adminAxiosInstance.delete(`/admin-api/genres/${genreId}/`);
                setGenres(genres.filter((genre) => genre.id !== genreId));
            } catch (err) {
                console.error("Error deleting Genre:", err);
                alert("Failed to delete Genre. Please try again later.");
            }
        }
    };

    // if (loading)
    //     return (
    //         <div className="loading">
    //             <div className="spinner-border text-primary" role="status">
    //                 <span className="visually-hidden">Loading...</span>
    //             </div>
    //         </div>
    //     );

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
                        <h1 className="page-header mb-4">Genres</h1>
                        <div className="d-flex justify-content-end mb-3">
                            <Link to="/admin/add-genre" className="btn btn-orange text-white">
                                Add Genre
                            </Link>
                        </div>
                        <div className="row">
                            {genres.length > 0 ? (
                                genres.map((genre) => (
                                    <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={genre.id}>
                                        <div className="card shadow-sm h-100">
                                            <div className="card-body d-flex flex-column justify-content-between">
                                                <h5 className="card-title text-center text-primary">{genre.name}</h5>
                                                <div className="mt-3 d-flex justify-content-center">
                                                    <Link
                                                        to={`/admin/edit-genre/${genre.id}`}
                                                        className="btn btn-success btn-sm me-2"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(genre.id)}
                                                        className="btn btn-danger btn-sm"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                                {/* <div className="mt-3 d-flex justify-content-center">
                                                    <Link
                                                        to={`/admin/edit-genre/${genre.id}`}
                                                        // className="btn btn-success btn-sm me-2"
                                                    >
                                                    <i className="fa fa-edit fa-solid fa-lg" style={{color: "green"}}></i>
                                                    </Link>
                                                    <span className="mx-2"
                                                        onClick={() => handleDelete(genre.id)}
                                                        // className="btn btn-danger btn-sm"
                                                    >
                                                    <i className="fa fa-trash-alt fa-solid fa-lg" style={{color: "red"}}></i>
                                                    </span>
                                                </div> */}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-12">
                                    <div className="alert alert-warning text-center">
                                        No Genres available.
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

export default AdminGenre;
