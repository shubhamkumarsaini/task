//Nav.js
import { NavLink, useNavigate } from "react-router";
import { adminLogout } from "../redux/slice/adminAuthSlice";
import { useDispatch } from "react-redux";

const AdminSidebar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleLogout = () => {
        // Clear tokens from localStorage
        localStorage.removeItem('adminAccessToken');
        localStorage.removeItem('adminRefreshToken');
        localStorage.removeItem('adminData');

        // Dispatch the logout action to reset the Redux state
        dispatch(adminLogout());

        // Redirect to the login page
        navigate('/admin');
    };

    return (
        <div className="navcontainer">
            <nav className="navb">
                <div className="nav-upper-options">
                    <NavLink
                        className={({ isActive }) => isActive ? "nav-option option1" : "nav-option"}
                        to="/admin/dashboard"
                    >
                        <i className="fa-regular fa-gauge-low fa-lg"></i>
                        <h5 className="admin-heading">Dashboard</h5>
                    </NavLink>

                    <NavLink
                        className={({ isActive }) => isActive ? "nav-option option1" : "nav-option"}
                        to="/admin/bannerimage"
                    >
                        <i className="fa-image fa-solid fa-lg"></i>
                        <h5 className="admin-heading">Home Image Banner</h5>
                    </NavLink>
                    
                    <NavLink
                        className={({ isActive }) => isActive ? "nav-option option1" : "nav-option"}
                        to="/admin/aboutus"
                    >
                        <i className="fa-solid fa-info-circle fa-lg"></i>
                        <h5 className="admin-heading">About Us</h5>
                    </NavLink>

                    

                    <NavLink
                        className={({ isActive }) => isActive ? "nav-option option1" : "nav-option"}
                        to="/admin/popupinstruction"
                    >
                        <i className="fa-solid fa-pen fa-lg"></i>
                        <h5 className="admin-heading">Instruction</h5>
                    </NavLink>

                    <NavLink
                        className={({ isActive }) => isActive ? "nav-option option1" : "nav-option"}
                        to="/admin/genres"
                    >
                        <i className="fa-regular fa-puzzle-piece fa-lg"></i>
                        <h5 className="admin-heading">Genre</h5>
                    </NavLink>

                    <NavLink
                        className={({ isActive }) => isActive ? "nav-option option1" : "nav-option"}
                        to="/admin/tvshow"
                    >
                        <i className="fa-regular fa-tv-retro fa-lg"></i>
                        <h5 className="admin-heading">TV Show</h5>
                    </NavLink>

                    <NavLink
                        className={({ isActive }) => isActive ? "nav-option option1" : "nav-option"}
                        to="/admin/episodes"
                    >
                        <i className="fa-regular  fa-album-collection fa-lg"></i>
                        <h5 className="admin-heading">Episodes</h5>
                    </NavLink>

                    <NavLink
                        className={({ isActive }) => isActive ? "nav-option option1" : "nav-option"}
                        to="/admin/daily-games"
                    >
                        <i className="fa-duotone fa-solid fa-photo-film"></i>
                        <h5 className="admin-heading">Daily Games</h5>
                    </NavLink>


                    <div onClick={handleLogout} className="nav-option option3">
                        <i className="fa-regular fa fa-sign-out fa-lg"></i>
                        <h5 className="admin-heading">Logout</h5>
                    </div>
                    {/*
                    <div className="nav-option option4">
                        <img
                            src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183321/6.png"
                            className="nav-img"
                            alt="institution"
                        />
                        <h5>Institution</h5>
                    </div>

                    <div className="nav-option option5">
                        <img
                            src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183323/10.png"
                            className="nav-img"
                            alt="blog"
                        />
                        <h5>Profile</h5>
                    </div>

                    <div className="nav-option option6">
                        <img
                            src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183320/4.png"
                            className="nav-img"
                            alt="settings"
                        />
                        <h5>Settings</h5>
                    </div>

                    <div className="nav-option logout">
                        <img
                            src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183321/7.png"
                            className="nav-img"
                            alt="logout"
                        />
                        <h5>Logout</h5>
                    </div> */}
                </div>
            </nav>
        </div>
    );
};

export default AdminSidebar;