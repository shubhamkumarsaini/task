import { useState, useEffect, useRef } from "react";
import axios from "axios";
//import { v4 as uuidv4 } from "uuid";
import Cookies from "js-cookie";
import {useParams, Link } from "react-router";

const ArchivedGames = () => {
  const apibaseUrl = import.meta.env.VITE_API_BASE_URL;
  const [archivedEpisodes, setarchivedEpisodes] = useState([]);
  const [currentImage, setCurrentImage] = useState(0);
  const [viewedImage, setViewedImage] = useState(0);
  const [buttonText, setButtonText] = useState("Share Result");
  // const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(false);
  const [pastgameOver, setpastGameOver] = useState(false);
  const [pastguesses, setpastGuesses] = useState([]); // State to store user's pastguesses
  const [showpastGuesses, setShowpastGuesses] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bannerImage, setBannerImage] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const debounceTimeout = useRef(null);
  const { gameId } = useParams();

  const handleTogglepastGuesses = () => {
    setShowpastGuesses((prev) => !prev);
  };

  useEffect(() => {
    

    // Fetch past day episodes using gameId
    axios
        .get(`${apibaseUrl}/pastday-episode-images/${gameId}/`)
        .then((response) => {
            setarchivedEpisodes(response.data); // Set the episodes as the past day episodes

            // Fetch banner image
            axios
                .get(`${apibaseUrl}/banner-image/`)
                .then((bannerResponse) => {
                    setBannerImage(bannerResponse.data.image); // Assuming API returns { bannerUrl: "image_url" }
                })
                .catch((error) => console.error("Error fetching banner:", error));

            // Retrieve saved game result from cookies
            const savedResult = Cookies.get("gameResult");
            if (savedResult) {
                const result = JSON.parse(savedResult);
                setAttempts(result.attempts);
                setCurrentImage(result.currentImage);
                setViewedImage(result.currentImage);
                setCorrect(result.correct);
                setpastGameOver(result.pastgameOver);
            }

            // Retrieve saved pastguesses from cookies
            const savedpastGuesses = Cookies.get("pastguesses");
            if (savedpastGuesses) {
                setpastGuesses(JSON.parse(savedpastGuesses));
            }
            
        })
        .catch((error) => console.error("Error fetching episodes:", error));
}, [gameId]); // Add gameId as a dependency




  const handleSearch = (query) => {
    setSearchQuery(query);
  
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
  
    debounceTimeout.current = setTimeout(() => {
      if (query.trim() === "") {
        setSearchResults([]);
        return;
      }
  
      setIsLoading(true);
      axios
        .get(`${apibaseUrl}/tvshows/titles/`, {
          params: { search: query },
        })
        .then((response) => {
          // Sort results: Titles containing the query string appear first
          const sortedResults = response.data.sort((a, b) => {
            const queryLower = query.toLowerCase();
            const aIncludes = a.title.toLowerCase().includes(queryLower);
            const bIncludes = b.title.toLowerCase().includes(queryLower);
  
            if (aIncludes && !bIncludes) return -1; // `a` should come before `b`
            if (!aIncludes && bIncludes) return 1;  // `b` should come before `a`
            return 0; // Maintain original order if both are equal
          });
  
          setSearchResults(sortedResults);
          setIsLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching search results:", error);
          setIsLoading(false);
        });
    }, 400); // 400ms debounce
  };
  const handleGuess = (selectedTitle) => {
      setSearchQuery(selectedTitle);
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
  
      const newpastGuesses = [...pastguesses, selectedTitle];
      setpastGuesses(newpastGuesses);
      
      if (
        selectedTitle.toLowerCase() ===
        archivedEpisodes[viewedImage]?.episode_title.toLowerCase()
      ) {
        setCorrect(true);
  
        axios.post(`${apibaseUrl}/save-score/`, {
          episode_id: archivedEpisodes[viewedImage]?.id,
          attempts: newAttempts,
        });
  
      } else {
        if (currentImage < archivedEpisodes.length - 1) {
          setCurrentImage((prev) => prev + 1);
          setViewedImage((prev) => prev + 1);
          // setGuess("");
        } else {
          setpastGameOver(true);
        }
      }
  
      setSearchQuery("");
      setSearchResults([]);
    };
  


  // Function to generate the color block sequence
  const generateColorBlocks = () => {
    const maxAttempts = 6;  // Maximum number of blocks to display

    // Map over the pastguesses to determine the color of each block
    const colorBlocks = pastguesses.map((guess) => {
      if (guess.toLowerCase() === archivedEpisodes[viewedImage]?.episode_title.toLowerCase()) {
        return "🟩";  // Green for correct pastguesses
      } else {
        return "🟥";  // Red for incorrect pastguesses
      }
    });

    // If there are fewer than 6 pastguesses, pad with ⬛ (gray) blocks
    while (colorBlocks.length < maxAttempts) {
      colorBlocks.push("⬛");  // Add gray blocks for remaining space
    }

    // Return only the first 6 blocks
    return colorBlocks.slice(0, maxAttempts).join(" ");  // Join the blocks into a string
  };

  // Share result handler
  const handleShare = () => {
    const currentEpisode = archivedEpisodes[viewedImage];
    const GameId = currentEpisode?.game_id || "N/A"; 
    const colorBlocks = generateColorBlocks();
    const gameUrl = 'https://wtf.iusedtowatchthis.com/'; // You can update with the actual URL
    
    const shareText = `Wtf.iusedtowatchthis #${GameId}\n🎥 ${colorBlocks}\n${gameUrl}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareText).then(() => {
      // Change button text to "Copied!"
      setButtonText("Copied!");
      
      // After 5 seconds, change it back to "Share Result"
      setTimeout(() => {
        setButtonText("Share Result");
      }, 5000); // 5 seconds delay
    });
  };
  

  const handleImageNavigation = (index) => {
    setViewedImage(index);
  };

  return (
    <section className="TvSection">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6">
          <div className="addBanner">
            <i className="fa-solid fa-circle-xmark" role="button"></i>
            {bannerImage ? (
              <img className="w-100" src={bannerImage} alt="Banner" />
            ) : (
              <img className="w-100" src="/assets/img/addBanner.jpg" alt="Banner" />
            )}
          </div>
            <div className="TvFram">
              <div className="TvFramHeader">
                <div className="logo">
                  <img src="/assets/img/logo-big-1.png" alt="Logo" />
                </div>
                <div className="TvFramMenu">
                  <Link to="/archive">
                    <span role="button">
                      <i className="fa-solid fa-calendar-days"></i>
                    </span>
                  </Link>
                  <a href=" ">
                    <span role="button">
                      <i className="fa-solid fa-chart-simple"></i>
                    </span>
                  </a>
                  <a href=" ">
                    <span role="button">
                      <i className="fa-solid fa-square-question"></i>
                    </span>
                  </a>
                </div>
              </div>
              <div className="TvImg" >
                <div className="imageCounter">
                  {!correct ? (
                    [...Array(currentImage + 1)].map((_, index) => (
                      <div
                        key={index}
                        className={`counter ${index === viewedImage ? "counterActive" : ""}`}
                        onClick={() => handleImageNavigation(index)}
                        role="button"
                      >
                        {index + 1}
                      </div>
                    ))
                  ) : (
                    archivedEpisodes.map((_, index) => (
                      <div
                        key={index}
                        className={`counter ${index === viewedImage ? "counterActive" : ""}`}
                        onClick={() => handleImageNavigation(index)}
                        role="button"
                      >
                        {index + 1}
                      </div>
                    ))
                  )}
                </div>
                {archivedEpisodes[viewedImage] && (
                  <img
                    className="w-100"
                    style={{ height: "42vh" }}
                    src={archivedEpisodes[viewedImage].image}
                    alt={`Episode ${viewedImage + 1}`}
                  />

                )}
                {searchResults.length > 0 && (
                  <ul className="list-group mt-2 search-results" style={{ maxHeight: '151px', overflowY: 'auto' }}>
                    {searchResults.map((result) => (
                      <li
                        key={result.id}
                        className="list-group-item list-group-item-action"
                        // onClick={() => handleGuess(result.title)}
                        onClick={() => setSearchQuery(result.title)} // Only updates the input value
                        role="button"
                      >
                        {result.title}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {!correct && !pastgameOver && currentImage < archivedEpisodes.length && (
                <>
                  <div className="TvSearchFrom">
                    <div className="input-group mt-2">
                      <input
                        type="text"
                        className="form-control rounded-0 py-2"
                        placeholder="Guess the Show or skip"
                        value={searchQuery}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                      <button
                        className="btn btn-dark rounded-0 px-3"
                        onClick={() => handleGuess(searchQuery)}
                        type="button"
                      >
                        SUBMIT
                      </button>
                    </div>
                    {isLoading && <div>Loading...</div>}

                  </div>
                  <div className="mt-3">
                    <h5>{pastguesses.length > 0 ? "Your Guesses:" : ""}</h5>
                    <ul>
                      {pastguesses.map((g, index) => (
                        <li key={index}>{g}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {correct && (
                <>
                  <div className="text-center mt-4">
                    <h3>🎉 Correct! 🎉</h3>
                    <p>You guessed it in {attempts} attempts!</p>
                    <p>Come back tomorrow for a new challenge!</p>
                    
                    {/* Static color blocks */}
                    <div className="mt-3">
                      <p>{generateColorBlocks()}</p>
                    </div>

                    <button className="btn btn-success" onClick={handleShare}>
                      {buttonText}
                    </button>
                  </div>
                  <div
                    className="mt-3 text-center"
                    onClick={handleTogglepastGuesses}
                  >
                    {showpastGuesses ? "Hide Guesses" : "Show Guesses"}
                  </div>
                  {showpastGuesses && (
                    <div className="text-center mt-3">
                      <p className="font-weight-bold">Your Guesses:</p>
                      <ul className="no-bullets p-0">
                        {pastguesses.map((g, index) => (
                          <li key={index} className="flex items-center justify-center mt-2">
                            <i
                              className={`fa ${g.toLowerCase() === archivedEpisodes[viewedImage]?.episode_title.toLowerCase()
                                ? 'fa-check'
                                : 'fa-times'
                                } mr-2`}
                              style={{
                                color:
                                  g.toLowerCase() === archivedEpisodes[viewedImage]?.episode_title.toLowerCase()
                                    ? 'green'
                                    : 'red',
                              }}
                            ></i>
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}

              {pastgameOver && (
                <div className="flex flex-col items-center justify-center min-h-screen">
                  <div className="text-center mt-4">
                    <h4>The correct answer was: {archivedEpisodes[viewedImage]?.episode_title}</h4>
                    <p>You guessed it in {attempts} attempts!</p>
                    
                    {/* Static color blocks */}
                    <div className="mt-3">
                      <p>{generateColorBlocks()}</p>
                    </div>

                    <button className="btn btn-success" onClick={handleShare}>
                      {buttonText}
                    </button>
                  </div>

                  <div
                    className="mt-3 text-center"
                    onClick={handleTogglepastGuesses}
                  >
                    <h2>{showpastGuesses ? "Hide Guesses" : "Show Guesses"}</h2>
                  </div>

                  {showpastGuesses && (
                    <div className="text-center mt-3">
                      <h6>Your Guesses:</h6>
                      <ul className="no-bullets text-center p-0">
                        {pastguesses.map((g, index) => (
                          <li key={index}>
                            <i className="fa fa-close" style={{ color: 'red' }}></i> {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchivedGames;
