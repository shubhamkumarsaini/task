import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router";

function Stats() {
  const apibaseUrl = import.meta.env.VITE_API_BASE_URL;
  const [bannerImage, setBannerImage] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [gameStats, setGameStats] = useState({
    played: 0,
    won: 0,
    winPercentage: 0.0,
    currentStreak: 0,
    maxStreak: 0,
    guessDistribution: [0, 0, 0, 0, 0, 0], // 1 to 6 guesses distribution
  });

  useEffect(() => {
    // Fetch the banner image from the API
    axios
      .get(`${apibaseUrl}/banner-image/`)
      .then((bannerResponse) => {
        setBannerImage(bannerResponse.data.image); // Assuming the API response contains an "image" field
        setBannerUrl(bannerResponse.data.url);
      })
      .catch((error) => {
        console.error("Error fetching banner image:", error);
      });

    // Fetch game statistics from localStorage
    const playedGamesHistory = JSON.parse(localStorage.getItem("playedGamesHistory") || "[]");

    const played = playedGamesHistory.length;
    const won = playedGamesHistory.filter((game) => game.correct).length;
    const winPercentage = played > 0 ? (won / played) * 100 : 0;

    let currentStreak = 0;
    let maxStreak = 0;
    let lastWinStreak = 0;

    // Calculate streaks
    playedGamesHistory.forEach((game) => {
      if (game.correct) {
        lastWinStreak += 1;
        currentStreak = lastWinStreak;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else {
        lastWinStreak = 0;
      }
    });

    // Calculate guess distribution
    const guessDistribution = [0, 0, 0, 0, 0, 0]; // 1 to 6 guesses
    playedGamesHistory.forEach((game) => {
      if (game.attempts <= 6) {
        guessDistribution[game.attempts - 1] += 1;
      }
    });

    // Set stats
    setGameStats({
      played,
      won,
      winPercentage,
      currentStreak,
      maxStreak,
      guessDistribution,
    });
  }, []); // Empty dependency array to fetch only once

  return (
    <section className="StatsSection">
      <div className="container">
        <div className="row justify-content-center">
          <div className="imageFramSize" style={{ width: "100%", maxWidth: "550px" }}>
            {/* Banner Section */}
            <div className="addBanner">
              <i className="fa-solid fa-circle-xmark" role="button"></i>
              {bannerImage ? (
                <Link to={bannerUrl || "#"} target="_blank" rel="noopener noreferrer">
                  <img className="w-100" src={bannerImage} alt="Banner" />
                </Link>
              ) : (
                <div>Loading...</div> // Placeholder text or spinner
              )}
            </div>

            {/* Stats Section */}
            <div className="StatsSectionInner">
              <div className="ArchiveHeader row">
                <div className="backMenu col-4">
                  <Link to="/">
                    <span>
                      <i className="fa-sharp fa-light fa-arrow-left pe-2"></i>Home
                    </span>
                  </Link>
                </div>
                <div className="centerHeading col-4 text-center fw-semibold fs-5">Stats</div>
              </div>

              <div className="statsCols">
                <div className="row">
                  <div className="col-lg-4">
                    <div className="statsColsInner">
                      <div className="statsColsHeader">Played</div>
                      <div className="statsColsBody">{gameStats.played}</div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="statsColsInner">
                      <div className="statsColsHeader">Won</div>
                      <div className="statsColsBody">{gameStats.won}</div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="statsColsInner">
                      <div className="statsColsHeader">Win %</div>
                      <div className="statsColsBody">{gameStats.winPercentage.toFixed(2)}%</div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="statsColsInner">
                      <div className="statsColsHeader">Current Streak</div>
                      <div className="statsColsBody">{gameStats.currentStreak}</div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="statsColsInner">
                      <div className="statsColsHeader">Max Streak</div>
                      <div className="statsColsBody">{gameStats.maxStreak}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="guessDistribution">
                <div className="fs-6 fw-semibold">GUESS DISTRIBUTION</div>
                <table>
                  <tbody>
                    {gameStats.guessDistribution.map((count, index) => (
                      <tr key={index}>
                        <th>{index + 1}</th>
                        <td>{count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="row">
                  <Link className="btn-btn archiveBtn" to="/archive">
                    ARCHIVE
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;




// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Link } from 'react-router';

// function Stats() {
//   const apibaseUrl = import.meta.env.VITE_API_BASE_URL;
//   const [bannerImage, setBannerImage] = useState('');
//   const [bannerUrl, setBannerUrl] = useState('');

//   useEffect(() => {
//     // Fetch the banner image from the API
//     axios
//       .get(`${apibaseUrl}/banner-image/`) // Example endpoint for banner image
//       .then((bannerResponse) => {
//         setBannerImage(bannerResponse.data.image); // Assuming the API response contains an "image" field
//         setBannerUrl(bannerResponse.data.url);
//       })
//       .catch((error) => {
//         console.error('Error fetching banner image:', error);
//       });
//   }, []);

//   return (
//     <section className="StatsSection">
//       <div className="container">
//         <div className="row justify-content-center">
//           <div className="imageFramSize" style={{ width: '100%', maxWidth: '550px' }}>
//             {/* Banner Section */}
//             <div className="addBanner">
//               <i className="fa-solid fa-circle-xmark" role="button"></i>
//               {bannerImage ? (
//                 <Link to={bannerUrl || '#'} target="_blank" rel="noopener noreferrer">
//                   <img className="w-100" src={bannerImage} alt="Banner" />
//                 </Link>
//               ) : (
//                 <div>Loading...</div> // Placeholder text or spinner
//               )}
//             </div>

//             {/* Stats Section */}
//             <div className="StatsSectionInner">
//               <div className="ArchiveHeader row">
//                 <div className="backMenu col-4">
//                   <a href="/">
//                     <span>
//                       <i className="fa-sharp fa-light fa-arrow-left pe-2"></i>Home
//                     </span>
//                   </a>
//                 </div>
//                 <div className="centerHeading col-4 text-center fw-semibold fs-5">Stats</div>
//               </div>

//               <div className="statsCols">
//                 <div className="row">
//                   <div className="col-lg-4">
//                     <div className="statsColsInner">
//                       <div className="statsColsHeader">Played</div>
//                       <div className="statsColsBody">1</div>
//                     </div>
//                   </div>
//                   <div className="col-lg-4">
//                     <div className="statsColsInner">
//                       <div className="statsColsHeader">Won</div>
//                       <div className="statsColsBody">0</div>
//                     </div>
//                   </div>
//                   <div className="col-lg-4">
//                     <div className="statsColsInner">
//                       <div className="statsColsHeader">Win %</div>
//                       <div className="statsColsBody">0.00</div>
//                     </div>
//                   </div>
//                   <div className="col-lg-6">
//                     <div className="statsColsInner">
//                       <div className="statsColsHeader">Current Streak</div>
//                       <div className="statsColsBody">0</div>
//                     </div>
//                   </div>
//                   <div className="col-lg-6">
//                     <div className="statsColsInner">
//                       <div className="statsColsHeader">Max Streak</div>
//                       <div className="statsColsBody">0</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="guessDistribution">
//                 <div className="fs-6 fw-semibold">GUESS DISTRIBUTION</div>
//                 <table>
//                   <tbody>
//                     <tr>
//                       <th>1</th>
//                       <td>0</td>
//                     </tr>
//                     <tr>
//                       <th>2</th>
//                       <td>0</td>
//                     </tr>
//                     <tr>
//                       <th>3</th>
//                       <td>0</td>
//                     </tr>
//                     <tr>
//                       <th>4</th>
//                       <td>0</td>
//                     </tr>
//                     <tr>
//                       <th>5</th>
//                       <td>0</td>
//                     </tr>
//                     <tr>
//                       <th>6</th>
//                       <td>0</td>
//                     </tr>
//                   </tbody>
//                 </table>
//                 <div className="row">
//                   {/* <div className="col-md-6"> */}
//                     <Link className="btn-btn archiveBtn" to="/archive">
//                       ARCHIVE
//                     </Link>
//                   {/* </div>
//                   <div className="col-md-6">
//                     <a className="btn-btn gamesBtn" href="">
//                       MORE GAMES
//                     </a>
//                   </div> */}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Stats;
