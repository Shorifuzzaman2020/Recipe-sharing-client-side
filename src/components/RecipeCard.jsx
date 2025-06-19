
import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import { useUser } from '../UserContext'; 

const RecipeCard = ({ recipe }) => {
    const navigate = useNavigate(); 
    const { user } = useUser(); 

    
    const handleRecipeDetails = (id) => {
        if (user) {
            
            navigate(`/recipe-details/${id}`);
        } else {
            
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
                <p>Total Like: {recipe.likeCount}</p>
                <div className="card-actions justify-end">
                    <button
                        className="btn btn-primary"
                        onClick={() => handleRecipeDetails(recipe._id)} 
                    >
                        See Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
