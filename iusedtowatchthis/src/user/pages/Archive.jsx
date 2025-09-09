import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router'; // For navigation

function Archive() {
  const apibaseUrl = import.meta.env.VITE_API_BASE_URL;
  const [pastGames, setPastGames] = useState([]);
  const [bannerImage, setBannerImage] = useState('');
  const [bannerUrl, setBannerUrl] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch the list of past games
    axios
      .get(`${apibaseUrl}/past-games/`)
      .then((response) => {
        setPastGames(response.data);
      })
      .catch((error) => {
        console.error('Error fetching past games:', error);
      });

    // Fetch the banner image from the API
    axios
      .get(`${apibaseUrl}/banner-image/`) // Example endpoint for banner image
      .then((bannerResponse) => {
        setBannerImage(bannerResponse.data.image); // Assuming the API response contains an "image" field
        setBannerUrl(bannerResponse.data.url);
        
      })
      .catch((error) => {
        console.error('Error fetching banner image:', error);
      });
  }, []);

  // Handle click event to navigate to the selected game's details
  const handleGameClick = (id) => {
    navigate(`/game/${id}`);
  };

  return (
    <section className="ArchiveSection">
      <div className="container">
        <div className="row justify-content-center">
          {/* <div className="col-lg-6"> */}
          <div className="imageFramSize" style={{ width: '100%', maxWidth: '550px' }}>
          <div className="addBanner">
            <i className="fa-solid fa-circle-xmark" role="button"></i>
            {bannerImage ? (
              <Link to={bannerUrl || "#"} target="_blank" rel="noopener noreferrer">
                <img className="w-100" src={bannerImage} alt="Banner" />
              </Link>
            ) : (
              <div>Loading...</div> // Placeholder text ya spinner
            )}
          </div>
            <div className="ArchiveSectionInner">
              <div className="ArchiveHeader row">
                <div className="backMenu col-4">
                  <Link to="/">
                    <span><i className="fa-sharp fa-light fa-arrow-left pe-2"></i>Home</span>
                  </Link>
                </div>
                <div className="centerHeading col-4 text-center fw-semibold fs-5">Archive</div>
              </div>

              <div className="RandomNumberMain">
                <div className="RandomNumberInner">
                  {pastGames.length > 0 ? (
                    pastGames.map((game, index) => (
                      <div
                        key={game.id}
                        className="RandomNumbers"
                        role="button"
                        onClick={() => handleGameClick(game.id)}
                      >
                        {/* Display descending count */}
                        {/* {game.id} */}
                        {pastGames.length - index} {/* Highest count first */}
                      </div>
                    ))
                  ) : (
                    <p>Loading past games...</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Archive;
