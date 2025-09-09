import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#fff" }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold text-primary" to="/">
            MyApp
          </Link>
          <div>
            <Link to="/register" className="btn btn-outline-primary me-2">
              Register
            </Link>
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow d-flex align-items-center justify-content-center text-center bg-white mt-auto">
        <div className="container">
          <h1 className="display-4 fw-bold text-dark mb-3">Welcome to MyApp</h1>
          <p className="lead text-muted mb-4">
            A simple and modern landing page. Start by registering or logging in to
            explore features.
          </p>
          <Link to="/register" className="btn btn-lg btn-primary shadow">
            Get Started
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-light py-3 text-center text-muted mt-auto">
        © {new Date().getFullYear()} MyApp. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;










// import { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import { v4 as uuidv4 } from "uuid";
// import Cookies from "js-cookie";
// import { Link } from "react-router";

// const Home = () => {
//   const apibaseUrl = import.meta.env.VITE_API_BASE_URL;
//   const [todayEpisodes, setTodayEpisodes] = useState([]);
//   const [currentImage, setCurrentImage] = useState(0);
//   const [viewedImage, setViewedImage] = useState(0);
//   const [buttonText, setButtonText] = useState("Share Result");
//   const [showInstructions, setShowInstructions] = useState(false);
//   const [instructions, setInstructions] = useState("");
//   // const [guess, setGuess] = useState("");
//   const [attempts, setAttempts] = useState(0);
//   const [correct, setCorrect] = useState(false);
//   const [gameOver, setGameOver] = useState(false);
//   const [guesses, setGuesses] = useState([]); // State to store user's guesses
//   const [showGuesses, setShowGuesses] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [bannerImage, setBannerImage] = useState("");
//   const [bannerUrl, setBannerUrl] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const debounceTimeout = useRef(null);
  

//   const toggleInstructions = () => {
//     setShowInstructions(!showInstructions);
//   };
  
//   const handleToggleGuesses = () => {
//     setShowGuesses((prev) => !prev);
//   };


 
//   useEffect(() => {
//     if (!localStorage.getItem("game-uuid")) {
//       localStorage.setItem("game-uuid", uuidv4());
//     }
   

//     const todayDate = new Date().toISOString().split("T")[0];
//     const playedGames = Cookies.get("playedGames");
//     const savedDate = Cookies.get("savedDate");

//     if (!savedDate || savedDate !== todayDate) {
//       Cookies.remove("playedGames");
//       Cookies.remove("gameResult");
//       Cookies.remove("guesses");
//       Cookies.set("savedDate", todayDate, { expires: 1 });
//       localStorage.removeItem("currentImageIndex"); // Clear index for new game
//     }
    
    

//     axios
//       .get(`${apibaseUrl}/today-episode-images/`)
//       .then((response) => {
//         setTodayEpisodes(response.data);


//         // Fetch banner image
//         axios
//           .get(`${apibaseUrl}/banner-image/`)
//           .then((bannerResponse) => {
//             setBannerImage(bannerResponse.data.image); // Assuming API returns { bannerUrl: "image_url" }
//             setBannerUrl(bannerResponse.data.url);
            
//           })
//           .catch((error) => console.error("Error fetching banner:", error));


//         const savedResult = Cookies.get("gameResult");
//         if (savedResult) {
//           const result = JSON.parse(savedResult);
//           setAttempts(result.attempts || 0);
//           console.log(`Attempts retrieved from cookies: ${result.attempts || 0}`);
//           setCurrentImage(result.currentImage);
//           setViewedImage(result.currentImage);
//           setCorrect(result.correct);
//           setGameOver(result.gameOver);
//         } 
        
//         const savedGuesses = Cookies.get("guesses");
//         if (savedGuesses) {
//           setGuesses(JSON.parse(savedGuesses));
//         }

//         // Retrieve index from localStorage
//         const savedIndex = localStorage.getItem("currentImageIndex");
//         if (savedIndex) {
//           const index = parseInt(savedIndex, 10);
//           setCurrentImage(index);
//           setViewedImage(index);
//         }
//       })
//       .catch((error) => console.error("Error fetching episodes:", error));


//       axios
//       .get(`${apibaseUrl}/popupinstruction/`) // Replace with your actual endpoint
//       .then((response) => {
//         setInstructions(response.data); // Assuming response.data contains the instructions object
//       })
//       .catch((error) => console.error("Error fetching instructions:", error));
// }, []);



//   const handleSearch = (query) => {
//     setSearchQuery(query);
  
//     if (debounceTimeout.current) {
//       clearTimeout(debounceTimeout.current);
//     }
  
//     debounceTimeout.current = setTimeout(() => {
//       if (query.trim() === "") {
//         setSearchResults([]);
//         return;
//       }
  
//       setIsLoading(true);
//       axios
//         .get(`${apibaseUrl}/tvshows/titles/`, {
//           params: { search: query },
//         })
//         .then((response) => {
//           // Sort results: Titles containing the query string appear first
//           const sortedResults = response.data.sort((a, b) => {
//             const queryLower = query.toLowerCase();
//             const aIncludes = a.title.toLowerCase().includes(queryLower);
//             const bIncludes = b.title.toLowerCase().includes(queryLower);
  
//             if (aIncludes && !bIncludes) return -1; // `a` should come before `b`
//             if (!aIncludes && bIncludes) return 1;  // `b` should come before `a`
//             return 0; // Maintain original order if both are equal
//           });
  
//           setSearchResults(sortedResults);
//           setIsLoading(false);
//         })
//         .catch((error) => {
//           console.error("Error fetching search results:", error);
//           setIsLoading(false);
//         });
//     }, 400); // 400ms debounce
//   };


  

//   const handleGuess = (selectedTitle) => {
//     setSearchQuery(selectedTitle);
//     const newAttempts = attempts + 1;
//     setAttempts(newAttempts);
    
//     Cookies.set(
//       "gameResult",
//       JSON.stringify({
//         attempts: newAttempts,
//         currentImage,
//         correct,
//         gameOver,
//       }),
//       { expires: 1 } // Cookies valid for 1 day
//     );

//     const newGuesses = [...guesses, selectedTitle];
//     setGuesses(newGuesses);
//     Cookies.set("guesses", JSON.stringify(newGuesses), { expires: 1 });
  
//     if (
//       selectedTitle.toLowerCase() ===
//       todayEpisodes[viewedImage]?.episode_title.toLowerCase()
//     ) {
//       setCorrect(true);
  
//       axios.post(`${apibaseUrl}/save-score/`, {
//         episode_id: todayEpisodes[viewedImage]?.id,
//         attempts: newAttempts,
//       });
  
//       saveGameResult(newAttempts, viewedImage, true, false);
//     } else {
//       if (currentImage < todayEpisodes.length - 1) {
//         const newImageIndex = currentImage + 1;
//         setCurrentImage(newImageIndex);
//         setViewedImage(newImageIndex);
//         localStorage.setItem("currentImageIndex", newImageIndex); // Save index to localStorage
//       } else {
//         setGameOver(true);
//         saveGameResult(newAttempts, viewedImage, false, true);
//         //setSearchResults([]); // Clear search results when the game is over
//       }
//     }
//     setSearchQuery("");
//     setSearchResults([]);
//   };
  
//   const saveGameResult = (attempts, currentImage, correct, gameOver) => {
//     const todayDate = new Date().toISOString().split("T")[0];
    
//     // Retrieve playedGames from cookies
//     let playedGames = Cookies.get("playedGames");
//     playedGames = playedGames ? JSON.parse(playedGames) : [];
  
//     // Add today's date to playedGames if not already present
//     if (!playedGames.includes(todayDate)) {
//       playedGames.push(todayDate);
//     }
//     Cookies.set("playedGames", JSON.stringify(playedGames), { expires: 1 });
  
//     // Save current game result in cookies
//     Cookies.set(
//       "gameResult",
//       JSON.stringify({
//         attempts,
//         currentImage,
//         correct,
//         gameOver,
//       }),
//       { expires: 1 }
//     );
  
//     // Retrieve playedGamesHistory from localStorage
//     const playedGamesHistory = JSON.parse(localStorage.getItem("playedGamesHistory") || "[]");
  
//     // Add today's game data to playedGamesHistory
//     const gameData = {
//       date: todayDate,
//       attempts,
//       currentImage,
//       correct,
//       gameOver,
//     };
  
//     // Check if today's data already exists in the history
//     const existingIndex = playedGamesHistory.findIndex((game) => game.date === todayDate);
//     if (existingIndex !== -1) {
//       // Update the existing record for today
//       playedGamesHistory[existingIndex] = gameData;
//     } else {
//       // Add new record for today
//       playedGamesHistory.push(gameData);
//     }
  
//     // Save the updated history back to localStorage
//     localStorage.setItem("playedGamesHistory", JSON.stringify(playedGamesHistory));
//   };
  
  

//   // const saveGameResult = (attempts, currentImage, correct, gameOver) => {
//   //   const todayDate = new Date().toISOString().split("T")[0];
//   //   let playedGames = Cookies.get("playedGames");
//   //   playedGames = playedGames ? JSON.parse(playedGames) : [];

//   //   if (!playedGames.includes(todayDate)) {
//   //     playedGames.push(todayDate);
//   //   }

//   //   Cookies.set("playedGames", JSON.stringify(playedGames), { expires: 1 });
//   //   Cookies.set(
//   //     "gameResult",
//   //     JSON.stringify({
//   //       attempts,
//   //       currentImage,
//   //       correct,
//   //       gameOver,
//   //     }),
//   //     { expires: 1 }
//   //   );
//   // };

//   // Function to generate the color block sequence
//   const generateColorBlocks = () => {
//     const maxAttempts = 6;  // Maximum number of blocks to display

//     // Map over the guesses to determine the color of each block
//     const colorBlocks = guesses.map((guess) => {
//       if (guess.toLowerCase() === todayEpisodes[viewedImage]?.episode_title.toLowerCase()) {
//         return "🟩";  // Green for correct guesses
//       } else {
//         return "🟥";  // Red for incorrect guesses
//       }
//     });

//     // If there are fewer than 6 guesses, pad with ⬛ (gray) blocks
//     while (colorBlocks.length < maxAttempts) {
//       colorBlocks.push("⬛");  // Add gray blocks for remaining space
//     }

//     // Return only the first 6 blocks
//     return colorBlocks.slice(0, maxAttempts).join(" ");  // Join the blocks into a string
//   };

//   // Share result handler

// //   const handleShare = () => {
// //     const currentEpisode = todayEpisodes[viewedImage];
// //     const dailyGameId = currentEpisode?.daily_game_id || "N/A";
// //     const colorBlocks = generateColorBlocks();
// //     const gameUrl = "https://iusedtowatchthis.com/";

// //     const shareText = `iusedtowatchthis #${dailyGameId}\n🎥 ${colorBlocks}\n${gameUrl}`;

// //     // Send the shareText to the parent page
// //     window.parent.postMessage({ type: "SHARE_TEXT", data: shareText }, "https://iusedtowatchthis.com/");

// //     // Change button text to "Copied!"
// //     setButtonText("Copied!");

// //     // After 5 seconds, change it back to "Share Result"
// //     setTimeout(() => {
// //         setButtonText("Share Result");
// //     }, 5000); // 5 seconds delay
// // };

// const handleShare = () => {
//   const currentEpisode = todayEpisodes[viewedImage];
//   const dailyGameId = currentEpisode?.daily_game_id || "N/A";
//   const colorBlocks = generateColorBlocks();
//   const gameUrl = "https://iusedtowatchthis.com/";

//   const shareText = `iusedtowatchthis #${dailyGameId}\n🎥 ${colorBlocks}\n${gameUrl}`;

//   // Always send the shareText to the parent page first
//   window.parent.postMessage({ type: "SHARE_TEXT", data: shareText }, "https://iusedtowatchthis.com/");
//   setButtonText("Copied!");

//   // After 5 seconds, change it back to "Share Result"
//   setTimeout(() => {
//       setButtonText("Share Result");
//   }, 5000);
//   // Attempt to copy text to clipboard
//   if (navigator.clipboard) {
//       navigator.clipboard.writeText(shareText)
//           .then(() => {
//               // Change button text to "Copied!"
//               setButtonText("Copied!");

//               // After 5 seconds, change it back to "Share Result"
//               setTimeout(() => {
//                   setButtonText("Share Result");
//               }, 5000); // 5 seconds delay
//           })
//           // .catch((error) => {
//           //     console.error("Clipboard copy failed:", error);
//           //     alert("Clipboard copy failed. Please try again.");
//           // });
//   } else {
//       // If Clipboard API is not available, do nothing further
//       console.info("Clipboard API is not supported in this browser.");
//   }
// };


  
// //   const handleShare = () => {
// //     const currentEpisode = todayEpisodes[viewedImage];
// //     const dailyGameId = currentEpisode?.daily_game_id || "N/A"; 
// //     const colorBlocks = generateColorBlocks();
// //     const gameUrl = 'https://wtf.iusedtowatchthis.com/'; // Actual URL
    
// //     const shareText = `Wtf.iusedtowatchthis #${dailyGameId}\n🎥 ${colorBlocks}\n${gameUrl}`;
// //     const targetDomains = ["https://beauty-service.ciseb.com/", "https://iusedtowatchthis.com/"]; // Array of domains

// //     // Send message to all target domains
// //     targetDomains.forEach((domain) => {
// //         window.parent.postMessage({ type: "SHARE_TEXT", data: shareText }, domain);
// //     });

// //     // Check if navigator.clipboard is available
// //     if (!navigator.clipboard) {
// //         alert("Clipboard API is not available in your browser.");
// //         return;
// //     }

// //     // Check clipboard permissions before copying text
// //     navigator.permissions.query({ name: "clipboard-write" })
// //         .then((result) => {
// //             console.log(`Clipboard permission status: ${result.state}`);
            
// //             if (result.state === "granted" || result.state === "prompt") {
// //                 // Clipboard permission is granted or available
// //                 navigator.clipboard.writeText(shareText)
// //                     .then(() => {
// //                         // Change button text to "Copied!"
// //                         setButtonText("Copied!");
                        
// //                         // After 5 seconds, change it back to "Share Result"
// //                         setTimeout(() => {
// //                             setButtonText("Share Result");
// //                         }, 5000); // 5 seconds delay
// //                     })
// //                     .catch((error) => {
// //                         console.error("Clipboard copy failed:", error);
// //                         alert("Clipboard copy failed. Please try again.");
// //                     });
// //             } else {
// //                 console.error("Clipboard permission denied.");
// //                 alert("Clipboard access is denied. Please enable clipboard access in your browser.");
// //             }
// //         })
// //         .catch((error) => {
// //             console.error("Error checking clipboard permissions:", error);
// //             alert("Error checking clipboard permissions.");
// //         });
// // };

  
  

//   const handleImageNavigation = (index) => {
//     setViewedImage(index);
//   };

//   return (

//     <section className="TvSection">
//       <div className="container">
//         <div className="row justify-content-center">
//           {/* <div className="col-lg-6"> */}
//           <div className="imageFramSize" style={{ width: '100%', maxWidth: '550px' }}>
//           {/* <iframe 
//   src="http://wtf.iusedtowatchthis.com/" 
//   allow="clipboard-write" 
//   style={{ border: 'none', width: '100%', height: '100%' }}
// ></iframe> */}
//           <div className="addBanner">
//             <i className="fa-solid fa-circle-xmark" role="button"></i>
//             {bannerImage ? (
//               <Link to={bannerUrl || "#"} target="_blank" rel="noopener noreferrer">
//                 <img className="w-100" src={bannerImage} alt="Banner" />
//               </Link>
//             ) : (
//               <div>Loading...</div> // Placeholder text ya spinner
//             )}
//           </div>
//             <div className="TvFram">
//               <div className="TvFramHeader">
//                 <div className="logo">
//                   <img src="/assets/img/logo-big-1.png" alt="Logo" />
//                 </div>
//                 <div className="TvFramMenu">
//                   <Link to="/archive">
//                     <span role="button">
//                       <i className="fa-solid fa-calendar-days"></i>
//                     </span>
//                   </Link>
//                   <Link to="/stats">
//                     <span role="button">
//                       <i className="fa-solid fa-chart-simple"></i>
//                     </span>
//                   </Link>
//                   <Link href="#" onClick={(e) => { e.preventDefault(); toggleInstructions(); }}>
//                     <span role="button">
//                       <i className="fa-solid fa-square-question"></i>
//                     </span>
//                   </Link>
//                 </div>
//                 {/* Instructions Modal */}
//                 {showInstructions && (
//                   <div className="modal d-block" tabIndex="-1">
//                     <div className="modal-dialog">
//                       <div className="modal-content">
//                         <div className="modal-header">
//                           <h4 className="modal-title">Instructions</h4>
//                           <button
//                             type="button"
//                             className="btn-close"
//                             onClick={toggleInstructions}
//                           ></button>
//                         </div>
                        
//                         <div className="modal-body">
//                           {isLoading ? (
//                             <p>Loading instructions...</p>
//                           ) : instructions ? (
//                             <>
//                               <h5>{instructions.title}</h5>
//                               {/* <ul> */}
//                               <div dangerouslySetInnerHTML={{ __html: instructions.content }}></div>
//                                 {/* {stripHTML(instructions.content)} */}
//                               {/* </ul> */}
//                             </>
//                           ) : (
//                             <p>No instructions available.</p>
//                           )}
//                         </div>
//                         <div className="modal-footer">
//                           <button
//                             type="button"
//                             className="btn btn-secondary"
//                             onClick={toggleInstructions}
//                           >
//                             Close
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>
//               <div className="TvImg" >
//                 <div className="imageCounter">
//                   {!correct ? (
//                     [...Array(currentImage + 1)].map((_, index) => (
//                       <div
//                         key={index}
//                         className={`counter ${index === viewedImage ? "counterActive" : ""}`}
//                         onClick={() => handleImageNavigation(index)}
//                         role="button"
//                       >
//                         {index + 1}
//                       </div>
//                     ))
//                   ) : (
//                     todayEpisodes.map((_, index) => (
//                       <div
//                         key={index}
//                         className={`counter ${index === viewedImage ? "counterActive" : ""}`}
//                         onClick={() => handleImageNavigation(index)}
//                         role="button"
//                       >
//                         {index + 1}
//                       </div>
//                     ))
//                   )}
//                 </div>
//                 {todayEpisodes[viewedImage] && (
//                   <img
//                     className="w-100"
//                     style={{
//                       height: "auto", // Let the height adjust automatically
//                       maxHeight: "42vh", // Optional: Limit the maximum height
//                       //objectFit: "contain", // Ensures the aspect ratio is preserved
//                     }}
//                     src={todayEpisodes[viewedImage].image}
//                     alt={`Episode ${viewedImage + 1}`}
//                   />
//                 )}
//                 {!gameOver && searchResults.length > 0 && (
//                   <ul className="list-group mt-2 search-results" style={{ maxHeight: '151px', overflowY: 'auto' }}>
//                     {searchResults.map((result) => (
//                       <li
//                         key={result.id}
//                         className="list-group-item list-group-item-action"
//                         //onClick={() => setSearchQuery(result.title)} // Only updates the input value
//                         onClick={() => {
//                                         setSearchQuery(result.title); // Update the input value
//                                         setSearchResults([]); // Immediately hide the dropdown
//                                       }}
//                         role="button"
//                       >
//                         {result.title}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>

//               {!correct && !gameOver && currentImage < todayEpisodes.length && (
//                 <>
//                   <div className="TvSearchFrom">
//                     <div className="input-group mt-2">
//                       <input
//                         type="text"
//                         className="form-control rounded-0 py-2"
//                         placeholder="Search a Show or Submit to Skip."
//                         value={searchQuery}
//                         onChange={(e) => handleSearch(e.target.value)}
//                       />
//                       <button
//                         className="btn btn-dark rounded-0 px-3"
//                         onClick={() => handleGuess(searchQuery)}
//                         type="button"
//                       >
//                         SUBMIT
//                       </button>
//                     </div>
//                     {isLoading && <div>Loading...</div>}

//                   </div>
//                   <div className="mt-3">
//                     <h5>{guesses.length > 0 ? "Your Guesses:" : ""}</h5>
//                     <ul>
//                       {guesses.map((g, index) => (
//                         <li key={index}>{g}</li>
//                       ))}
//                     </ul>
//                   </div>
//                 </>
//               )}

//               {correct && (
//                 <>
//                   <div className="text-center mt-4">
//                     <h3>🎉 Correct! 🎉</h3>
//                     <p>You guessed it in {attempts} attempts!</p>
//                     <p>Come back tomorrow for a new challenge!</p>
                    
//                     {/* Static color blocks */}
//                     <div className="mt-3">
//                       <p>{generateColorBlocks()}</p>
//                     </div>

//                     <button className="btn btn-success" onClick={handleShare}>
//                       {buttonText}
//                     </button>
//                   </div>
//                   <div
//                     className="mt-3 text-center"
//                     onClick={handleToggleGuesses}
//                   >
//                   <h2>{showGuesses ? "Hide Guesses" : "Show Guesses"}</h2>
//                   </div>
//                   {showGuesses && (
//                     <div className="text-center mt-3">
//                       <p className="font-weight-bold">Your Guesses:</p>
//                       <ul className="no-bullets p-0">
//                         {guesses.map((g, index) => (
//                           <li key={index} className="flex items-center justify-center mt-2">
//                             <i
//                               className={`fa ${g.toLowerCase() === todayEpisodes[viewedImage]?.episode_title.toLowerCase()
//                                 ? 'fa-check'
//                                 : 'fa-times'
//                                 } mr-2`}
//                               style={{
//                                 color:
//                                   g.toLowerCase() === todayEpisodes[viewedImage]?.episode_title.toLowerCase()
//                                     ? 'green'
//                                     : 'red',
//                               }}
//                             ></i>
//                             {g}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}
//                 </>
//               )}

//               {gameOver && (
//                 <div className="flex flex-col items-center justify-center min-h-screen">
//                   <div className="text-center mt-4">
//                     <h4>The correct answer was: {todayEpisodes[viewedImage]?.episode_title}</h4>
//                     <p>You cleared all {attempts} attempts!</p>
                    
//                     {/* Static color blocks */}
//                     <div className="mt-3">
//                       <p>{generateColorBlocks()}</p>
//                     </div>

//                     <button className="btn btn-success" onClick={handleShare}>
//                       {buttonText}
//                     </button>
//                   </div>

//                   <div
//                     className="mt-3 text-center"
//                     onClick={handleToggleGuesses}
//                   >
//                     <h2>{showGuesses ? "Hide Guesses" : "Show Guesses"}</h2>
//                   </div>

//                   {showGuesses && (
//                     <div className="text-center mt-3">
//                       <h6>Your Guesses:</h6>
//                       <ul className="no-bullets text-center p-0">
//                         {guesses.map((g, index) => (
//                           <li key={index}>
//                             <i className="fa fa-close" style={{ color: 'red' }}></i> {g}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Home;
