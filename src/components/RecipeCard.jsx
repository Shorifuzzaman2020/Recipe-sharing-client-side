
import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import { useUser } from '../UserContext'; 

const RecipeCard = ({ recipe }) => {
    const navigate = useNavigate();  // Initialize the navigate function
    const { user } = useUser(); // Access user state from context

    // Define the onClick handler for navigating to the recipe details page
    const handleRecipeDetails = (id) => {
        if (user) {
            // If the user is logged in, navigate to the recipe details page
            navigate(`/recipe-details/${id}`);
        } else {
            // If the user is not logged in, redirect to the login page
            navigate('/login');
        }
    };

    return (
        <div className="card card-side bg-base-100 shadow-sm border-2">
            <figure className="p-6">
                <img className="rounded-lg" src={recipe.image} alt="Recipe" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{recipe.title}</h2>
                <p>{recipe.cuisineType}</p>
                <p>Preparation Time: {recipe.preparationTime} Minutes</p>
                <div className="card-actions justify-end">
                    <button
                        className="btn btn-primary"
                        onClick={() => handleRecipeDetails(recipe._id)} // Handle the click event
                    >
                        See Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
