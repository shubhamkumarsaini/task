import { useEffect, useState } from "react";
import { Link } from "react-router";
import AdminHeader from "../../../components/AdminHeader";
import AdminSidebar from "../../../components/AdminSidebar";
import { adminAxiosInstance } from "../../../../shared/dataProvider/axios";
import Loader from "../../../../shared/components/Loader";

const AdminDailyGames = () => {
  const [dailyGames, setDailyGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch daily games from API
  useEffect(() => {
    const fetchDailyGames = async () => {
      try {
        setLoading(true);
        const response = await adminAxiosInstance.get("/admin-api/daily-games/");
        setDailyGames(response.data);
      } catch (err) {
        console.error("Error fetching daily games:", err);
        setError("Error fetching daily games. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchDailyGames();
  }, []);

  // Handle delete action
  const handleDelete = async (gameId) => {
    if (window.confirm("Are you sure you want to delete this daily game?")) {
      try {
        await adminAxiosInstance.delete(`/admin-api/daily-games/${gameId}/`);
        setDailyGames(dailyGames.filter((game) => game.id !== gameId));
      } catch (err) {
        console.error("Error deleting daily game:", err);
        alert("Failed to delete daily game. Please try again later.");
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
            <h1 className="page-header mb-4">Daily Games</h1>
            <div className="row">
              <div className="col-xl-12">
                <div className="card shadow-sm">
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Daily Games List</h5>
                    <Link
                      to="/admin/add-daily-game"
                      className="btn btn-orange text-white"
                    >
                      Add Daily Game
                    </Link>
                  </div>
                  <div className="card-body p-0">
                    <table className="table table-striped table-hover m-0">
                      <thead className="table-dark">
                        <tr>
                          <th>#</th>
                          <th>Date</th>
                          <th>Episode</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dailyGames.length > 0 ? (
                          dailyGames.map((game, index) => (
                            <tr key={game.id}>
                              <td>{index + 1}</td>
                              <td>{game.date}</td>
                              <td>{game.episode_title}</td>
                              <td>
                                <Link
                                  to={`/admin/edit-daily-game/${game.id}`}
                                  //className="btn btn-success btn-sm me-2"
                                >
                                  <i className="fa fa-edit fa-solid fa-lg" style={{color: "green"}}></i>
                                </Link>
                                <span className="mx-2"
                                  onClick={() => handleDelete(game.id)}
                                  //className="btn btn-danger btn-sm"
                                >
                                  <i className="fa fa-trash-alt fa-solid fa-lg" style={{color: "red"}}></i>
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="4" className="text-center py-3">
                              No Daily Games available.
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

export default AdminDailyGames;
