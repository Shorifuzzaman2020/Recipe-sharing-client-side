
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useUser } from '../UserContext'; // Import useUser to check if user is logged in

const RecipeDetails = () => {
  const { id } = useParams();
  const { user } = useUser();  // Access logged-in user
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    // Fetch recipe data by ID
    fetch(`http://localhost:3000/recipes/${id}`)
      .then((res) => res.json())
      .then((data) => setRecipe(data));
  }, [id]);

  // Handle the like button click
  const handleLike = () => {
    if (user && recipe.userId !== user.uid) {
      const updatedRecipe = { ...recipe, likeCount: recipe.likeCount + 1 };
      setRecipe(updatedRecipe);

      // Update like count in the backend
      fetch(`http://localhost:3000/recipes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ likeCount: updatedRecipe.likeCount }),
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {recipe && (
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Top Like Count Text */}
          <div className="text-center mb-6">
            <p className="text-lg text-gray-600">
              {recipe.likeCount} people interested in this recipe
            </p>
          </div>

          <div className="md:flex">
            {/* Recipe Image */}
            <div className="md:w-1/2">
              <img src={recipe.image} alt={recipe.title} className="w-full h-72 object-cover rounded-lg shadow-md" />
            </div>

            {/* Recipe Details */}
            <div className="md:w-1/2 md:pl-8 p-6">
              <h1 className="text-3xl font-bold text-blue-600 mb-3">{recipe.title}</h1>
              <p className="text-lg text-gray-700 mb-4">{recipe.cuisineType}</p>
              <p className="text-sm text-gray-500 mb-4">Preparation Time: {recipe.preparationTime} minutes</p>
              <p className="text-lg text-gray-800 mb-6">{recipe.description}</p>

              {/* Like Count & Like Button */}
              <div className="flex items-center mb-4">
                <button
                  onClick={handleLike}
                  disabled={recipe.userId === user?.uid} // Disable if the user is the recipe creator
                  className={`${
                    recipe.userId === user?.uid ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                  } text-white p-2 rounded-full focus:outline-none`}
                >
                  Like
                </button>
              </div>

              {/* Back to All Recipes Button */}
              <div className="mt-6">
                <button
                  onClick={() => window.history.back()}  // Go back to previous page
                  className="bg-gray-500 text-white py-2 px-4 rounded-full hover:bg-gray-700 focus:outline-none"
                >
                  Back to All Recipes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeDetails;
