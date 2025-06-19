
import React, { useState, useEffect } from 'react';
import { useUser } from '../UserContext';  
import RecipeCard from './RecipeCard';

const MyRecipes = () => {
  const { user } = useUser();  
  const [myRecipes, setMyRecipes] = useState([]);

  useEffect(() => {
    if (user) {
      fetch(`http://localhost:3000/recipes/all`)
        .then((res) => res.json())
        .then((data) => {
          const userRecipes = data.filter((recipe) => recipe.userId === user.uid);
          setMyRecipes(userRecipes);
        });
    }
  }, [user]);

  return (
    <div className="w-11/12 mx-auto">
      <p className='text-2xl font-bold text-center my-4'>Your Added Recipes are here!</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-4">
        {myRecipes.map((recipe) => (
          <RecipeCard key={recipe._id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default MyRecipes;
