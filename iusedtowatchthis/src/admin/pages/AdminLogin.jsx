import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { adminLogin } from '../redux/slice/adminAuthSlice';
// import { adminAxiosInstance } from '../../shared/dataProvider/axios';
import axios from 'axios';
import Loader from '../../shared/components/Loader';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
  const { isLoggedIn } = useSelector((state) => state.adminAuth);

  // Redirect if already logged in
  if (isLoggedIn) {
    return <Navigate to="/admin/dashboard" />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${apiBaseUrl}/admin-api/`, {
        email,
        password,
      });

      if (response.status === 200) {
        const { access, refresh, role } = response.data;
        if (role === 'superuser') {
          localStorage.setItem('adminAccessToken', access);
          localStorage.setItem('adminRefreshToken', refresh);
          localStorage.setItem('adminData', JSON.stringify({ token: access, adminDetails: { email, role } }));

          dispatch(adminLogin({ token: access, adminDetails: { email, role } }));
          navigate('/admin/dashboard');
        } else {
          setError('You do not have admin access');
        }
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page admin-body">
      {loading && <Loader/> }
      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card p-4 shadow-lg" style={{ width: '100%', maxWidth: '400px' }}>
          <div className="text-center mb-4">
            <img src="/assets/img/logo-big-1.png" alt="Logo" className="mb-3" style={{ width: '120px' }} />
            <h4 className="text-light">Admin Login</h4>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="emailAddress"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="emailAddress">Email Address</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="password">Password</label>
            </div>
            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="rememberMe"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              <label className="form-check-label" htmlFor="rememberMe">
                Remember Me
              </label>
            </div>
            {error && <p className="text-danger">{error}</p>}
            <button type="submit" className="btn btn-primary w-100">Sign In</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
