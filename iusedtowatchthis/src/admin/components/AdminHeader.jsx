import { useState} from "react";

const AdminHeader = () => {
    const [searchQuery, setSearchQuery] = useState("");

    const handleInputChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            console.log("Searching for:", searchQuery);
            // Add the actual search functionality here (e.g., API call or filter logic)
        } else {
            console.log("Search query is empty.");
        }
    };
    return (
        <header className="admin-header">
            <div className="logosec">
                <img src="/assets/img/logo-big-1.png" className="logo" />
                {/* <div className="logo">I Used To Watch This</div> */}
                {/* <i className="fa-regular fas fa-bars fa-2x" style={{color: '#0f172a'}}></i> */}
            </div>

            <div className="searchbar">
                <form onSubmit={handleSearch}>
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={handleInputChange}
                        className="search-input"
                    />
                    <button type="submit" className="searchbtn" style={{ display: 'inline-block' }}>
                        <i className="fa-regular fa fa-search fa-lg" style={{ color: '#fff' }}></i>
                    </button>
                </form>
            </div>

            <div className="message">
                <div className="circle"></div>
                <i className="fa-regular fa fa-bell fa-2x" style={{color: '#0f172a'}}></i>
                <div className="dp">
                    <img src=
                        "https://media.geeksforgeeks.org/wp-content/uploads/20221210180014/profile-removebg-preview.png"
                        className="dpicn"
                        alt="dp" />
                </div>
            </div>

        </header>
    );
};

export default AdminHeader;