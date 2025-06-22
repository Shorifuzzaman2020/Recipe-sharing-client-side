
import React, { useState, useEffect } from 'react';
import { useUser } from '../UserContext';  
import MyRecipesCard from './MyRecipesCard';

const MyRecipes = () => {
  const { user, isLoggedIn, loading } = useUser();  
  const [myRecipes, setMyRecipes] = useState([]);

  useEffect(() => {
    if (user && isLoggedIn) {
      fetch(`https://recipe-book-server-site.vercel.app/recipes/all`)
        .then((res) => res.json())
        .then((data) => {
          const userRecipes = data.filter((recipe) => recipe.userId === user.uid);
          setMyRecipes(userRecipes);
        });
    }
  }, [user, isLoggedIn]);

  const handleDeleteRecipe = (recipeId) => {
    // Remove the recipe from the list immediately after deletion
    setMyRecipes((prevRecipes) => prevRecipes.filter(recipe => recipe._id !== recipeId));
  };

  if (loading) {
    return <div>Loading...</div>; // Optionally, show a loading state while checking auth
  }

  if (!isLoggedIn) {
    // Redirect to login page if not logged in
    return <Redirect to="/login" />;
  }

  return (
    <div className="w-11/12 mx-auto">
      <p className='text-2xl font-bold text-center my-4'>Your Added Recipes are here!</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-4">
        {myRecipes.map((recipe) => (
          <MyRecipesCard key={recipe._id} recipe={recipe} onDelete={handleDeleteRecipe} />
        ))}
      </div>
    </div>
  );
};

export default MyRecipes;
