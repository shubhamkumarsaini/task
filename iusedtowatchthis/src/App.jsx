// import { useEffect } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router';
import { Provider as AdminProvider } from 'react-redux';
import ScrollToTop from './shared/ScrollToTop';
import UserApp from './user/UserApp';
import AdminApp from './admin/AdminApp';
import adminStore from './admin/redux/adminStore';
// import './App.css'

function App() {
  // useEffect(() => {
  //   // Add class to body on mount
  //   document.body.classList.add("bg-dark-theme");

  //   // Clean up by removing the class on unmount
  //   return () => {
  //     document.body.classList.remove("bg-dark-theme");
  //   };
  // }, []);

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route
          path="/*"
          element={
            <UserApp />
          }
        />
        <Route
          path="/admin/*"
          element={
            <AdminProvider store={adminStore}>
              <AdminApp />
            </AdminProvider>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
