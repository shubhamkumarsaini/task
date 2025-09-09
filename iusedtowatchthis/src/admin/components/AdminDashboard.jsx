import { useEffect, useState } from "react";
import { adminAxiosInstance } from "../../shared/dataProvider/axios";

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    total_genres: 0,
    total_tv_shows: 0,
    total_episodes: 0,
    total_games: 0,
    episodes: [],
  });

  useEffect(() => {
    // Fetch data from the API
    const fetchData = async () => {
      try {
        const response = await adminAxiosInstance.get("/admin-api/summary-counts/"); 
        setDashboardData(response.data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="main">
      <div className="searchbar2">
        <input type="text" name="" id="" placeholder="Search" />
        <div className="searchbtn">
          <img
            src="https://media.geeksforgeeks.org/wp-content/uploads/20221210180758/Untitled-design-(28).png"
            className="icn srchicn"
            alt="search-button"
          />
        </div>
      </div>

      <div className="box-container">
        <div className="box box1">
          <div className="text">
            <h2 className="admin-heading-dashboard topic-heading">{dashboardData.total_genres}</h2>
            <h2 className="admin-heading-dashboard topic">Total Genres</h2>
          </div>
          <i className="fa-regular fa-puzzle-piece fa-lg fa-2x" style={{ color: "#fff" }}></i>
          
        </div>

        <div className="box box2">
          <div className="text">
            <h2 className="admin-heading-dashboard topic-heading">{dashboardData.total_tv_shows}</h2>
            <h2 className="admin-heading-dashboard topic">Total TV Shows</h2>
          </div>
          <i className="fa-regular fa-tv-retro fa-lg fa-2x" style={{ color: "#fff" }}></i>
         
        </div>

        <div className="box box3">
          <div className="text">
            <h2 className="admin-heading-dashboard topic-heading">{dashboardData.total_episodes}</h2>
            <h2 className="admin-heading-dashboard topic">Total Episodes</h2>
          </div>
          <i className="fa-regular  fa-album-collection fa-lg fa-2x" style={{ color: "#fff" }}></i>
          
        </div>

        <div className="box box4">
          <div className="text">
            <h2 className="admin-heading-dashboard topic-heading">{dashboardData.total_games}</h2>
            <h2 className="admin-heading-dashboard topic">Total Games</h2>
          </div>
          <i className="fa-duotone fa-solid fa-photo-film fa-2x" style={{ color: "#fff" }}></i>
          
        </div>
      </div>

      <div className="report-container">
        <div className="report-header">
          <h1 className="admin-heading-dashboard recent-Articles">Recent Episodes</h1>
        </div>

        <div className="report-body">

          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th className="text-center">ID</th>
                  <th className="text-center">Show Title</th>
                  <th className="text-center">Season</th>
                  <th className="text-center">Episode</th>
                  <th className="text-center">Air Date</th>
                </tr>
              </thead>
              <tbody>
                {dashboardData.episodes.map((episode, index) => (
                  <tr key={episode.id}>
                    {/* <td className="text-center">{dashboardData.episodes.length - index}</td> */}
                    <td className="text-center">{index + 1}</td>
                    <td className="text-center">{episode.show_title}</td>
                    <td className="text-center">{episode.season}</td>
                    <td className="text-center">{episode.episode_number}</td>
                    <td className="text-center">{episode.air_date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;




// //Main.js

// // import { useSelector } from "react-redux";

// // import React from 'react';

// const AdminDashboard = () => {
//   // const { isLoggedIn } = useSelector((state) => state.adminAuth);
//   return (
//     <div className="main">
//       <div className="searchbar2">
//         <input type="text" name="" id="" placeholder="Search" />
//         <div className="searchbtn">
//           <img
//             src="https://media.geeksforgeeks.org/wp-content/uploads/20221210180758/Untitled-design-(28).png"
//             className="icn srchicn"
//             alt="search-button"
//           />
//         </div>
//       </div>

//       {/ <h1>logged In {isLoggedIn? "Atul": "Not"}</h1> /}

//       <div className="box-container">
//         <div className="box box1">
//           <div className="text">
//             <h2 className="topic-heading">60.5k</h2>
//             <h2 className="topic">Article Views</h2>
//           </div>
//           {/* <img
//             src="https://media.geeksforgeeks.org/wp-content/uploads/20221210184645/Untitled-design-(31).png"
//             alt="Views"
//           /> */}
//           <i className="fa-regular fa fa-eye fa-2x" style={{color: '#fff'}}></i>
//         </div>

//         <div className="box box2">
//           <div className="text">
//             <h2 className="topic-heading">150</h2>
//             <h2 className="topic">Likes</h2>
//           </div>
//           <i className="fa-regular fa fa-thumbs-up fa-2x" style={{color: '#fff'}}></i>
//         </div>

//         <div className="box box3">
//           <div className="text">
//             <h2 className="topic-heading">320</h2>
//             <h2 className="topic">Comments</h2>
//           </div>
//           <i className="fa-regular fa fa-comments fa-2x" style={{color: '#fff'}}></i>
//         </div>

//         <div className="box box4">
//           <div className="text">
//             <h2 className="topic-heading">70</h2>
//             <h2 className="topic">Published</h2>
//           </div>
//           <i className="fa-regular fa fa-check-square	fa-2x" style={{color: '#fff'}}></i>
//         </div>
//       </div>

//       <div className="report-container">
//         <div className="report-header">
//           <h1 className="recent-Articles">Recent Articles</h1>
//           <button className="view">View All</button>
//         </div>

//         <div className="report-body">
//           <div className="report-topic-heading">
//             <h3 className="t-op">Article</h3>
//             <h3 className="t-op">Views</h3>
//             <h3 className="t-op">Comments</h3>
//             <h3 className="t-op">Status</h3>
//           </div>

//           <div className="items">
//             <div className="item1">
//               <h3 className="t-op-nextlvl">Article 73</h3>
//               <h3 className="t-op-nextlvl">2.9k</h3>
//               <h3 className="t-op-nextlvl">210</h3>
//               <h3 className="t-op-nextlvl label-tag">Published</h3>
//             </div>

//             <div className="item1">
//               <h3 className="t-op-nextlvl">Article 72</h3>
//               <h3 className="t-op-nextlvl">1.5k</h3>
//               <h3 className="t-op-nextlvl">360</h3>
//               <h3 className="t-op-nextlvl label-tag">Published</h3>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;