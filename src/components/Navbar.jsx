

import React, { useState } from 'react';
import { useUser } from '../UserContext'; // Import useUser to manage user state
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa'; // Mobile menu icons
import { auth } from '../firebase.init'; // Firebase auth instance

const Navbar = () => {
  const { user, setUser } = useUser(); // Access user state from context
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Mobile menu state
  const navigate = useNavigate(); // For navigation

  // Handle logout functionality
  const handleLogout = async () => {
    try {
      await auth.signOut(); // Sign out from Firebase
      setUser(null); // Update user state in context
      navigate('/login'); // Redirect to login page
    } catch (err) {
      console.log('Error signing out: ', err.message); // Log any errors
    }
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Check if the current path is active
  const isActive = (path) => window.location.pathname === path;

  // Redirect to login page if user is not logged in
  const handleRedirect = (path) => {
    if (!user) {
      navigate('/login');
    } else {
      navigate(path);
    }
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex items-center justify-between">
      <div className="text-xl font-bold">
        <Link to="/">Recipe Book</Link>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="lg:hidden flex items-center">
        <button onClick={toggleMobileMenu} className="text-white">
          {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex space-x-4">
        <Link to="/" className={`${isActive('/') ? 'text-yellow-300 font-semibold' : 'hover:underline'}`}>Home</Link>
        <button>
          <Link to='/all-recipes' className={`${isActive('/all-recipes') ? 'text-yellow-300 font-semibold' : 'hover:underline'}`}
        >
          All Recipes </Link>
        </button>
        {user ? (
          <>
            <button
              onClick={() => handleRedirect('/addRecipe')}
              className={`${isActive('/addRecipe') ? 'text-yellow-300 font-semibold' : 'hover:underline'}`}
            >
              Add Recipe
            </button>
            <Link to="/my-recipes" className={`${isActive('/my-recipes') ? 'text-yellow-300 font-semibold' : 'hover:underline'}`}>My Recipes</Link>
          </>
        ) : null}
      </div>

      {/* Desktop Auth */}
      <div className="hidden lg:flex items-center space-x-4">
        {user ? (
          <div className="flex items-center space-x-2">
            <img src={user.photoURL || 'https://www.gravatar.com/avatar/'} alt={user.displayName} className="w-10 h-10 rounded-full" />
            <button
              onClick={handleLogout}  // Logout functionality here
              className="bg-red-500 text-white p-2 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link to="/login" className="bg-white text-black p-2 rounded hover:bg-blue-700">Login</Link>
            <Link to="/register" className="bg-white text-black p-2 rounded hover:bg-blue-700">Register</Link>
          </>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-blue-600 text-white p-4 z-50 shadow-lg">
          <div className="space-y-4">
            <Link
              to="/"
              className={`${isActive('/') ? 'text-yellow-300 font-semibold' : 'hover:underline'} block`}
            >
              Home
            </Link>
            <button
              onClick={() => handleRedirect('/all-recipes')}
              className={`${isActive('/all-recipes') ? 'text-yellow-300 font-semibold' : 'hover:underline'} block`}
            >
              All Recipes
            </button>
            {user ? (
              <>
                <button
                  onClick={() => handleRedirect('/addRecipe')}
                  className={`${isActive('/addRecipe') ? 'text-yellow-300 font-semibold' : 'hover:underline'} block`}
                >
                  Add Recipe
                </button>
                <Link
                  to="/my-recipes"
                  className={`${isActive('/my-recipes') ? 'text-yellow-300 font-semibold' : 'hover:underline'} block`}
                >
                  My Recipes
                </Link>
                <button
                  onClick={handleLogout}  // Logout functionality here for mobile
                  className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-700"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
