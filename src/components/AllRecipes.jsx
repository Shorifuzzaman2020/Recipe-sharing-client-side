// src/components/AllRecipes.jsx

import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';

const AllRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [cuisineType, setCuisineType] = useState('');

  useEffect(() => {
    fetch(`http://localhost:3000/recipes`)
      .then((res) => res.json())
      .then((data) => setRecipes(data));
  }, [cuisineType]);

  return (
    <div>
      <select onChange={(e) => setCuisineType(e.target.value)}>
        <option value="">All</option>
        <option value="Italian">Italian</option>
        <option value="Mexican">Mexican</option>
        <option value="Indian">Indian</option>
        <option value="Chinese">Chinese</option>
      </select>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe._id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default AllRecipes;
