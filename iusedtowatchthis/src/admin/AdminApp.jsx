
import { Route, Routes, Navigate } from 'react-router';
import AdminLogin from './pages/AdminLogin';
import Admin from './pages/Admin';
import './Admin.css';
import AdminTVShow from './pages/ContentManage/AdminTVShow';
import { useSelector } from 'react-redux';
import AddTVShow from './pages/ContentManage/AdminTVShow/AddTVShow';
import EditTVShow from './pages/ContentManage/AdminTVShow/EditTVShow';
import AdminEpisodes from './pages/ContentManage/AdminEpisodes';
import AddEpisode from './pages/ContentManage/AdminEpisodes/AddEpisode';
import EditEpisode from './pages/ContentManage/AdminEpisodes/EditEpisode';
import AdminDailyGames from './pages/ContentManage/AdminDailyGames';
import AddDailyGame from './pages/ContentManage/AdminDailyGames/AddDailyGame';
import EditDailyGame from './pages/ContentManage/AdminDailyGames/EditDailyGame';
import AddEditGenre from './pages/ContentManage/AdminGenre/AddEditGenre';
import AdminGenre from './pages/ContentManage/AdminGenre';
import EditImageBanner from './pages/ContentManage/AdminHomeBanner/EditImageBanner';
import EditAboutUs from './pages/ContentManage/AdminAboutUs/EditAboutUs';
import EditPopupInstruction from './pages/ContentManage/PopupInstruction/EditPopupInstruction';

// import { useEffect } from 'react';

// import './App.css'
// const DashboardRedirect = () => {
//     const navigate = useNavigate();
//     const { admin, isLoggedIn } = useSelector((state) => state.adminAuth);

//     useEffect(() => {
//         if (!isLoggedIn) {
//             navigate('/login');
//         } else {
//             navigate('/admin/dashboard');
//         }

//     }, [isLoggedIn, admin, navigate]);

//     return null; // This component doesn't render anything itself
// };


const AdminApp = () => {
    const { isLoggedIn } = useSelector((state) => state.adminAuth);

    return (
        <Routes>
            <Route path="/" element={isLoggedIn ? <Navigate to="/admin/dashboard" /> : <AdminLogin />} />
            <Route path="/dashboard" element={isLoggedIn ? <Admin /> : <Navigate to="/admin" />} />
            <Route path="/genres" element={isLoggedIn ? <AdminGenre /> : <Navigate to="/admin" />} />
            <Route path="/add-genre" element={isLoggedIn ? <AddEditGenre /> : <Navigate to="/admin" />} />
            <Route path="/edit-genre/:id" element={isLoggedIn ? <AddEditGenre /> : <Navigate to="/admin" />} />
            <Route path="/bannerimage" element={isLoggedIn ? <EditImageBanner /> : <Navigate to="/admin" />} />
            <Route path="/aboutus" element={isLoggedIn ? <EditAboutUs /> : <Navigate to="/admin" />} />
            <Route path="/popupinstruction" element={isLoggedIn ? <EditPopupInstruction /> : <Navigate to="/admin" />} />
            <Route path="/tvshow" element={isLoggedIn ? <AdminTVShow /> : <Navigate to="/admin" />} />
            <Route path="/add-tvshow" element={isLoggedIn ? <AddTVShow /> : <Navigate to="/admin" />} />
            <Route path="/edit-tvshow/:id" element={isLoggedIn ? <EditTVShow /> : <Navigate to="/admin" />} />
            <Route path="/daily-games" element={isLoggedIn ? <AdminDailyGames /> : <Navigate to="/admin" />} />
            <Route path="/add-daily-game" element={isLoggedIn ? <AddDailyGame /> : <Navigate to="/admin" />} />
            <Route path="/edit-daily-game/:id" element={isLoggedIn ? <EditDailyGame /> : <Navigate to="/admin" />} />
            <Route path="/episodes" element={<AdminEpisodes />} />
            <Route path="/add-episode" element={<AddEpisode />} />
            <Route path="/edit-episode/:episodeId" element={isLoggedIn ? <EditEpisode /> : <Navigate to="/admin" />} />
        </Routes>
    );
}

export default AdminApp
