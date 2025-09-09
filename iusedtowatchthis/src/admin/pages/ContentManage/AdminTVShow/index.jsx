import { useEffect, useState } from "react";
import { Link } from "react-router";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import Loader from "../../../../shared/components/Loader";

const AdminTVShow = () => {
  const [tvShows, setTVShows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTVShows = async () => {
      try {
        setLoading(true);
        const response = await adminAxiosInstance.get(
          "/admin-api/tvshows/"
        );
        setTVShows(response.data);
      } catch (err) {
        console.error("Error fetching TV Shows:", err);
        setError("Error fetching TV Shows. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTVShows();
  }, []);

  const handleDelete = async (tvShowId) => {
    if (window.confirm("Are you sure you want to delete this TV Show?")) {
      try {
        await adminAxiosInstance.delete(`/admin-api/tvshows/${tvShowId}/`);
        setTVShows(tvShows.filter((tvShow) => tvShow.id !== tvShowId));
      } catch (err) {
        console.error("Error deleting TV Show:", err);
        alert("Failed to delete TV Show. Please try again later.");
      }
    }
  };

  // if (loading)
  //   return (
  //     <div className="loading">
  //       <div className="spinner-border text-primary" role="status">
  //         <span className="visually-hidden">Loading...</span>
  //       </div>
  //     </div>
  //   );

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <>
      <AdminHeader />
      <div className="main-container">
        <AdminSidebar />
        <div className="main container">
          {loading && <Loader/>}
          <div id="content" className="app-content">
            <h1 className="page-header mb-4">TV Shows</h1>
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">TV Shows List</h5>
                    <Link
                      to="/admin/add-tvshow"
                      className="btn btn-orange text-white"
                    >
                      Add TV Show
                    </Link>
                  </div>
                  <div className="card-body p-0">
                    <table className="table table-striped table-hover m-0">
                      <thead className="table-dark">
                        <tr>
                          <th>#</th>
                          <th>Title</th>
                          <th>Description</th>
                          <th>Genre</th>
                          <th>Air Date</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tvShows.length > 0 ? (
                          tvShows.map((tvShow, index) => (
                            <tr key={tvShow.id}>
                              <td>{index + 1}</td>
                              <td>{tvShow.title}</td>
                              <td>{tvShow.description}</td>
                              <td>{tvShow.genre_name}</td>
                              <td>{tvShow.air_date}</td>
                              <td>
                                <Link
                                  to={`/admin/edit-tvshow/${tvShow.id}`}
                                  // className="btn btn-success btn-sm me-2"
                                >
                                  <i className="fa fa-edit fa-solid fa-lg" style={{color: "green"}}></i>
                                </Link>
                                <span className="mx-2"
                                  onClick={() => handleDelete(tvShow.id)}
                                  // className="btn btn-danger btn-sm"
                                >
                                  <i className="fa fa-trash-alt fa-solid fa-lg" style={{color: "red"}}></i>
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="6" className="text-center py-3">
                              No TV Shows available.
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

export default AdminTVShow;
