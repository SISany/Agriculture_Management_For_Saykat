import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <img src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=35&h=35&fit=crop" alt="AgriLink" style={{ width: '35px', height: '35px', borderRadius: '8px' }} />
        Agri<span>Link</span>
      </Link>
      
      <div className="navbar-nav">
        <Link to="/products" className="nav-link">Products</Link>
        
        {user ? (
          <>
            {user.role === 'farmer' && (
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
            )}
            <Link to="/chat" className="nav-link">💬 Chat</Link>
            <div className="user-menu">
              <span className="user-name">Hello, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
            <Link to="/register" className="btn btn-secondary btn-sm">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
