
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom'; 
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
import ErrorPage from './components/ErrorPage.jsx';
import EditRecipe from './components/EditRecipe.jsx';


const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,  
    children: [
      {
        index: true,
        loader: () => fetch('http://localhost:3000/recipes').then(res => res.json()), 
        element: <Home />,  
      },
      {
        path: 'addRecipe',
        element: <AddRecipe />,  
      },
      {
        path: '/recipe-details/:id',
        element: <RecipeDetails />,  
      },
      {
        path: 'recipeCard',
        element: <RecipeCard />,  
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
      {
        path: 'edit-recipe/:id',
        element: <EditRecipe />
      },
      
    ],
    
  },
  {
        path: '/*',
        element: <ErrorPage />
  },
  
]);


createRoot(document.getElementById('root')).render(

  <UserProvider>
    <RouterProvider router={router} />
  </UserProvider>
);
