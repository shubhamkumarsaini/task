import { useEffect, useState } from "react";
import { Link } from "react-router";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import Loader from "../../../../shared/components/Loader";

const AdminEpisodes = () => {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEpisodes = async () => {
      try {
        setLoading(true);
        const response = await adminAxiosInstance.get("/admin-api/episodes/");
        setEpisodes(response.data);
      } catch (err) {
        console.error("Error fetching episodes:", err);
        setError("Error fetching episodes. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEpisodes();
  }, []);

  const handleDelete = async (episodeId) => {
    if (window.confirm("Are you sure you want to delete this episode?")) {
      try {
        await adminAxiosInstance.delete(`/admin-api/episodes/${episodeId}/`);
        setEpisodes(episodes.filter((episode) => episode.id !== episodeId));
      } catch (err) {
        console.error("Error deleting episode:", err);
        alert("Failed to delete episode. Please try again later.");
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
        {loading && <Loader/>}
        <div className="main container">
          <div id="content" className="app-content">
            <h1 className="page-header mb-4">Episodes</h1>
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Episodes List</h5>
                    <Link
                      to="/admin/add-episode"
                      className="btn btn-orange text-white"
                    >
                      Add Episode
                    </Link>
                  </div>
                  <div className="card-body p-0">
                    <table className="table table-striped table-hover m-0">
                      <thead className="table-dark">
                        <tr>
                          <th>#</th>
                          <th>TV Show</th>
                          <th>Season</th>
                          <th>Episode</th>
                          <th>Air Date</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {episodes.length > 0 ? (
                          episodes.map((episode, index) => (
                            <tr key={episode.id}>
                              <td>{index + 1}</td>
                              <td>{episode.show_title}</td>
                              <td>{episode.season}</td>
                              <td>{episode.episode_number}</td>
                              <td>{episode.air_date}</td>
                              <td>
                                <Link
                                  to={`/admin/edit-episode/${episode.id}`}
                                  //className="btn btn-success btn-sm me-2"
                                >
                                  <i className="fa fa-edit fa-solid fa-lg" style={{color: "green"}}></i>
                                </Link>
                                <span className="mx-2"
                                  onClick={() => handleDelete(episode.id)}
                                  //className="btn btn-danger btn-sm"
                                >
                                  <i className="fa fa-trash-alt fa-solid fa-lg" style={{color: "red"}}></i>
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="6" className="text-center py-3">
                              No Episodes available.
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

export default AdminEpisodes;
