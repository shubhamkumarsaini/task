import { useState, useEffect, useRef } from "react";
import axios from "axios";
import {useParams, Link } from "react-router";

const ArchivedGames = () => {
  const apibaseUrl = import.meta.env.VITE_API_BASE_URL;
  const [archivedEpisodes, setarchivedEpisodes] = useState([]);
  const [currentImage, setCurrentImage] = useState(0);
  const [viewedImage, setViewedImage] = useState(0);
  const [buttonText, setButtonText] = useState("Share Result");
  const [showInstructions, setShowInstructions] = useState(false);
  const [instructions, setInstructions] = useState("");
  // const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(false);
  const [pastgameOver, setpastGameOver] = useState(false);
  const [pastguesses, setpastGuesses] = useState([]); // State to store user's pastguesses
  const [showpastGuesses, setShowpastGuesses] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bannerImage, setBannerImage] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const debounceTimeout = useRef(null);
  const { gameId } = useParams();

  const toggleInstructions = () => {
    setShowInstructions(!showInstructions);
  };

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
                    setBannerUrl(bannerResponse.data.url);
                })
                .catch((error) => console.error("Error fetching banner:", error));
        })
        .catch((error) => console.error("Error fetching episodes:", error));
        
        axios
              .get(`${apibaseUrl}/popupinstruction/`) // Replace with your actual endpoint
              .then((response) => {
                setInstructions(response.data); // Assuming response.data contains the instructions object
              })
              .catch((error) => console.error("Error fetching instructions:", error));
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
    // Skip guessing if the game is already over
    if (pastgameOver) return;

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
        } else {
            setpastGameOver(true); // Mark the game as over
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


  const handleShare = () => {
    const currentEpisode = archivedEpisodes[viewedImage];
    const GameId = currentEpisode?.game_id || "N/A";
    const colorBlocks = generateColorBlocks();
    const gameUrl = "https://iusedtowatchthis.com/";

    const shareText = `iusedtowatchthis #${GameId}\n🎥 ${colorBlocks}\n${gameUrl}`;

    // Always send the shareText to the parent page first
    window.parent.postMessage({ type: "SHARE_TEXT", data: shareText }, "https://iusedtowatchthis.com/");
    setButtonText("Copied!");

    // After 5 seconds, change it back to "Share Result"
    setTimeout(() => {
        setButtonText("Share Result");
    }, 5000);
    // Attempt to copy text to clipboard
    if (navigator.clipboard) {
        navigator.clipboard.writeText(shareText)
            .then(() => {
                // Change button text to "Copied!"
                setButtonText("Copied!");

                // After 5 seconds, change it back to "Share Result"
                setTimeout(() => {
                    setButtonText("Share Result");
                }, 5000); // 5 seconds delay
            })
            // .catch((error) => {
            //     console.error("Clipboard copy failed:", error);
            //     alert("Clipboard copy failed. Please try again.");
            // });
    } else {
        // If Clipboard API is not available, do nothing further
        console.info("Clipboard API is not supported in this browser.");
    }
};



//   const handleShare = () => {
//     const currentEpisode = archivedEpisodes[viewedImage];
//     const GameId = currentEpisode?.game_id || "N/A"; 
//     const colorBlocks = generateColorBlocks();
//     const gameUrl = 'https://wtf.iusedtowatchthis.com/'; // Actual URL
    
//     const shareText = `Wtf.iusedtowatchthis #${GameId}\n🎥 ${colorBlocks}\n${gameUrl}`;
//     const targetDomains = ["https://beauty-service.ciseb.com/", "https://iusedtowatchthis.com/"]; // Array of domains

//     // Send message to all target domains
//     targetDomains.forEach((domain) => {
//         window.parent.postMessage({ type: "SHARE_TEXT", data: shareText }, domain);
//     });

//     // Check if navigator.clipboard is available
//     if (!navigator.clipboard) {
//         alert("Clipboard API is not available in your browser.");
//         return;
//     }

//     // Check clipboard permissions before copying text
//     navigator.permissions.query({ name: "clipboard-write" })
//         .then((result) => {
//             console.log(`Clipboard permission status: ${result.state}`);
            
//             if (result.state === "granted" || result.state === "prompt") {
//                 // Clipboard permission is granted or available
//                 navigator.clipboard.writeText(shareText)
//                     .then(() => {
//                         // Change button text to "Copied!"
//                         setButtonText("Copied!");
                        
//                         // After 5 seconds, change it back to "Share Result"
//                         setTimeout(() => {
//                             setButtonText("Share Result");
//                         }, 5000); // 5 seconds delay
//                     })
//                     .catch((error) => {
//                         console.error("Clipboard copy failed:", error);
//                         alert("Clipboard copy failed. Please try again.");
//                     });
//             } else {
//                 console.error("Clipboard permission denied.");
//                 alert("Clipboard access is denied. Please enable clipboard access in your browser.");
//             }
//         })
//         .catch((error) => {
//             console.error("Error checking clipboard permissions:", error);
//             alert("Error checking clipboard permissions.");
//         });
// };


  // const handleShare = () => {
  //   const currentEpisode = archivedEpisodes[viewedImage];
  //   const GameId = currentEpisode?.game_id || "N/A"; 
  //   const colorBlocks = generateColorBlocks();
  //   const gameUrl = 'https://wtf.iusedtowatchthis.com/'; // You can update with the actual URL
    
  //   const shareText = `Wtf.iusedtowatchthis #${GameId}\n🎥 ${colorBlocks}\n${gameUrl}`;
    
  //   navigator.permissions.query({ name: "clipboard-write" })
  //   .then((result) => console.log(`Clipboard permission status: ${result.state}`))
  //   .catch((error) => console.error("Error checking clipboard permissions:", error));
  //   // Copy to clipboard
  //   navigator.clipboard.writeText(shareText).then(() => {
  //     // Change button text to "Copied!"
  //     setButtonText("Copied!");
      
  //     // After 5 seconds, change it back to "Share Result"
  //     setTimeout(() => {
  //       setButtonText("Share Result");
  //     }, 5000); // 5 seconds delay
  //   });
  // };

  // Share result handler
  // const handleShare = () => {
  //   const currentEpisode = archivedEpisodes[viewedImage];
  //   const GameId = currentEpisode?.game_id || "N/A"; 
  //   const colorBlocks = generateColorBlocks();
  //   alert("handle share function");
  //   // Check if the game is running in an iframe
  //   const isInIframe = window.self !== window.top;
  
  //   // Determine the appropriate URL to share
  //   const gameUrl = isInIframe 
  //     ? 'https://iusedtowatchthis.com/retrotv-fun/' // URL where the iframe is hosted
  //     : 'https://wtf.iusedtowatchthis.com/'; // Direct game URL
  
  //   const shareText = `Wtf.iusedtowatchthis #${GameId}\n🎥 ${colorBlocks}\n${gameUrl}`;
    
  //   // Copy to clipboard
  //   navigator.clipboard.writeText(shareText)
  //   .then(() => {
  //     setButtonText("Copied!");
  //     setTimeout(() => setButtonText("Share Result"), 5000);
  //   })
  //   .catch(() => {
  //     console.error("Clipboard copy failed. Showing fallback.");
  //     alert("Clipboard access is blocked. Please copy manually:");
  //     const fallbackInput = document.createElement("input");
  //     fallbackInput.value = shareText;
  //     document.body.appendChild(fallbackInput);
  //     fallbackInput.select();
  //     document.execCommand("copy");
  //     fallbackInput.remove();
  //   });
  // };
  

  const handleImageNavigation = (index) => {
    setViewedImage(index);
  };

  return (
    <section className="TvSection">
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
                  <Link to="/stats">
                    <span role="button">
                      <i className="fa-solid fa-chart-simple"></i>
                    </span>
                  </Link>
                  <Link href="#" onClick={(e) => { e.preventDefault(); toggleInstructions(); }}>
                    <span role="button">
                      <i className="fa-solid fa-square-question"></i>
                    </span>
                  </Link>
                </div>
                {/* Instructions Modal */}
                {showInstructions && (
                  <div className="modal d-block" tabIndex="-1">
                    <div className="modal-dialog">
                      <div className="modal-content">
                        <div className="modal-header">
                          <h4 className="modal-title">Instructions</h4>
                          <button
                            type="button"
                            className="btn-close"
                            onClick={toggleInstructions}
                          ></button>
                        </div>
                        
                        <div className="modal-body">
                          {isLoading ? (
                            <p>Loading instructions...</p>
                          ) : instructions ? (
                            <>
                              <h5>{instructions.title}</h5>
                              {/* <ul> */}
                              <div dangerouslySetInnerHTML={{ __html: instructions.content }}></div>
                                {/* {stripHTML(instructions.content)} */}
                              {/* </ul> */}
                            </>
                          ) : (
                            <p>No instructions available.</p>
                          )}
                        </div>
                        <div className="modal-footer">
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={toggleInstructions}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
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
                    style={{
                      height: "auto", // Let the height adjust automatically
                      maxHeight: "42vh", // Optional: Limit the maximum height
                      //objectFit: "contain", // Ensures the aspect ratio is preserved
                    }}
                    src={archivedEpisodes[viewedImage].image}
                    alt={`Episode ${viewedImage + 1}`}
                  />

                )}
                {!pastgameOver && searchResults.length > 0 && (
                  <ul className="list-group mt-2 search-results" style={{ maxHeight: '151px', overflowY: 'auto' }}>
                      {searchResults.map((result) => (
                          <li
                              key={result.id}
                              className="list-group-item list-group-item-action"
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
                        placeholder="Search a Show or Submit to Skip."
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
                  <h2>{showpastGuesses ? "Hide Guesses" : "Show Guesses"}</h2>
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
