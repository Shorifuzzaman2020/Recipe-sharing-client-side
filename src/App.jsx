

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './UserContext'; // Import UserProvider
import Home from './components/Home';
import AddRecipe from './components/AddRecipe';
import RecipeDetails from './components/RecipeDetails';
import AllRecipes from './components/AllRecipes';
import Login from './components/Login';
import Register from './components/Register';
import MyRecipes from './components/MyRecipes';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './layouts/MainLayout';

function App() {
  return (
    <UserProvider> {/* Make sure UserProvider wraps the entire app */}
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="all-recipes" element={<AllRecipes />} />
            <Route path="recipe-details/:id" element={<RecipeDetails />} />
            <Route path="add-recipe" element={<ProtectedRoute><AddRecipe /></ProtectedRoute>} />
            <Route path="my-recipes" element={<ProtectedRoute><MyRecipes /></ProtectedRoute>} />
          </Route>

          {/* Public Routes */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
