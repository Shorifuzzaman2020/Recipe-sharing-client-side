

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useUser } from '../UserContext';
import { AiOutlineLike } from "react-icons/ai";
const RecipeDetails = () => {
    const { id } = useParams();
    const { user } = useUser();
    const [recipe, setRecipe] = useState(null);

    useEffect(() => {

        fetch(`http://localhost:3000/recipes/${id}`)
            .then((res) => res.json())
            .then((data) => setRecipe(data));
    }, [id]);


    const handleLike = () => {
        if (user && recipe.userId !== user.userId) {
            const updatedRecipe = { ...recipe, likeCount: recipe.likeCount + 1 };
            setRecipe(updatedRecipe);


            const likeButton = document.getElementById('like-button');
            likeButton.disabled = true;

            fetch(`http://localhost:3000/recipes/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ likeCount: updatedRecipe.likeCount }),
            })
                .then((res) => {
                    if (!res.ok) {
                        throw new Error('Failed to update like count');
                    }
                    return res.json();
                })
                .then(() => {

                    likeButton.disabled = false;
                })
                .catch((err) => {
                    Swal.fire({
                        title: 'Error!',
                        text: err.message || 'Something went wrong.',
                        icon: 'error',
                    });
                    console.error('Fetch error:', err);
                });
        }
    };

    return (
        
        <div className="max-w-6xl w-11/12 mx-auto p-6">
            {recipe && (
                <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                    <div className="text-center mb-6">
                        <p className="text-lg border-2 rounded-2xl bg-blue-50 text-gray-600">
                            {recipe.likeCount} people interested in this recipe
                        </p>
                    </div>

                    <div className="flex flex-col items-center justify-center space-y-6">
                        <div className="flex flex-col items-center">
                            <div className="">
                                <img
                                    src={recipe.image}
                                    alt={recipe.title}
                                    className="w-full h-72 object-cover rounded-lg shadow-md"
                                />
                            </div>

                            <div className=" md:pl-8 p-6">
                                <h1 className="text-3xl font-bold text-blue-600 mb-3">{recipe.title}</h1>
                                <p className="text-lg text-gray-700 mb-4">{recipe.cuisineType}</p>
                                <p className="text-sm text-gray-500 mb-4">
                                    Preparation Time: {recipe.preparationTime} minutes
                                </p>
                                <p className="text-lg text-gray-800 mb-6"><span className='font-bold'>Ingredients: </span><br /> {recipe.ingredients}</p>
                                <p className="text-lg text-gray-800 mb-6"><span className='font-bold'>Instructions:</span> <br /> {recipe.instructions}</p>
                                <p className="text-lg text-gray-800 mb-6"><span className='font-bold'>Recipe Owner:</span> <br /> {recipe.userName}</p>

                                <div className="flex items-center mb-4 justify-between">
                                    <button
                                        onClick={() => window.history.back()}
                                        className="bg-gray-500 text-white py-2 px-4 rounded-full hover:bg-gray-700 focus:outline-none"
                                    >
                                        Back to All Recipes
                                    </button>
                                    <button
                                        id="like-button"
                                        onClick={handleLike}
                                        disabled={recipe.userId === user?.uid}
                                        className={`${recipe.userId === user?.uid
                                                ? 'bg-gray-400 cursor-not-allowed'
                                                : 'bg-blue-500 hover:bg-blue-600'
                                            } text-white text-2xl p-4 rounded-full focus:outline-none`}
                                    >
                                        <AiOutlineLike />
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>

    );
};

export default RecipeDetails;
