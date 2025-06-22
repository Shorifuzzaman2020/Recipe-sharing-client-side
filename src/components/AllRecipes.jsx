

import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';

const AllRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [cuisineType, setCuisineType] = useState('');

  useEffect(() => {
    fetch(`https://recipe-book-server-site.vercel.app/recipes/all`)
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data);
        setFilteredRecipes(data);
      });
  }, []);

  useEffect(() => {
    if (cuisineType === '') {
      setFilteredRecipes(recipes);
    } else {
      setFilteredRecipes(recipes.filter((recipe) => recipe.cuisineType === cuisineType));
    }
  }, [cuisineType, recipes]);

  return (
    <div className='w-11/12 mx-auto mb-3'>
        <h1 className='text-3xl font-bold text-center my-4'>All Recipes are here!</h1>
      <select onChange={(e) => setCuisineType(e.target.value)}>
        <option value="">All</option>
        <option value="Italian">Italian</option>
        <option value="Mexican">Mexican</option>
        <option value="Indian">Indian</option>
        <option value="Chinese">Chinese</option>
      </select>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe._id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default AllRecipes;
