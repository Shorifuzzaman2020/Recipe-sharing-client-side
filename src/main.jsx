
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom'; // Use the correct import for React Router

import MainLayout from './layouts/MainLayout.jsx';
import AddRecipe from './components/AddRecipe.jsx';
import Home from './components/Home.jsx';
import RecipeCard from './components/RecipeCard.jsx';
import RecipeDetails from './components/RecipeDetails.jsx';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import MyRecipes from './components/MyRecipes.jsx';
import { UserProvider } from './UserContext.jsx';
import AllRecipes from './components/AllRecipes.jsx';

// Set up the router with the correct `element` prop
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,  // Use `element` instead of `Component`
    children: [
      {
        index: true,
        loader: () => fetch('http://localhost:3000/recipes').then(res => res.json()), // Ensure proper response handling
        element: <Home />,  // Use `element` instead of `Component`
      },
      {
        path: 'addRecipe',
        element: <AddRecipe />,  // Use `element` instead of `Component`
      },
      {
        path: '/recipe-details/:id',
        element: <RecipeDetails />,  // Use `element` instead of `Component`
      },
      {
        path: 'recipeCard',
        element: <RecipeCard />,  // Use `element` instead of `Component`
      },
      {
        path: 'login',
        element: <Login />
      },
      {
        path: 'register',
        element: <Register />
      },
      {
        path: 'my-recipes',
        element: <MyRecipes />
      },
      {
        path: 'all-recipes',
        element: <AllRecipes />
      },
    ],
  },
]);

// Render the app
createRoot(document.getElementById('root')).render(

  <UserProvider>
    <RouterProvider router={router} />
  </UserProvider>
);
