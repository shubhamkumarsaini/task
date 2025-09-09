// src/pages/Admin.js
// import React from 'react';
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
// import Dashboard from '../components/Dashboard';
// import './Admin.css'; // Import the new Admin.css file
import AdminDashboard from "../components/AdminDashboard";

const Admin = () => {
  return (
    <div>
     <AdminHeader />
    <div className="main-container">
    <AdminSidebar />
    <AdminDashboard />
    </div>
  </div>
  );
};

export default Admin;