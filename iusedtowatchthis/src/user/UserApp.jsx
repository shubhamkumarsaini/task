import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import Home from './pages/Home';
import Archive from './pages/Archive';
// import Header from './components/Header';
import ArchivedGames from './pages/ArchievedGames';
import AboutUs from './pages/AboutUs';
import Footer from './components/footer';
import Articles from './pages/Articles';
import ArticleDetails from './pages/ArticlesDetails';
import Stats from './pages/Stats';
import Register from './pages/register';
import Login from './pages/login';
import Profile from './pages/profile';
// import './App.css'

function UserApp() {
  const location = useLocation();

  useEffect(() => {
    // Check if the current route is not the About Us page
    if (location.pathname !== '/about-us' && location.pathname !== '/articles' && location.pathname !== '/articledetails') {
      document.body.classList.add("bg-dark-theme");
    } else {
      document.body.classList.remove("bg-dark-theme");
    }
    
    return () => {
      document.body.classList.remove("bg-dark-theme");
    };
  }, [location]);

  return (
    <>
      <div>
        {/* <Header /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/articledetails" element={<ArticleDetails />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/game/:gameId" element={<ArchivedGames />} />
        </Routes>

        {(location.pathname === '/articles' || location.pathname === '/about-us' || location.pathname === '/articledetails') && <Footer />}
      </div>
    </>
  );
}

export default UserApp;
