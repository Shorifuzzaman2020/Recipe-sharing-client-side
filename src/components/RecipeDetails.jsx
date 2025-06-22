
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../UserContext';
import { AiOutlineLike, AiOutlineEdit, AiOutlineDelete } from "react-icons/ai";
import Swal from 'sweetalert2';

const RecipeDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useUser();
    const [recipe, setRecipe] = useState(null);
    const [isOwner, setIsOwner] = useState(false);

    useEffect(() => {
        fetchRecipe();
    }, [id, user]);

    const fetchRecipe = () => {
        fetch(`https://recipe-book-server-site.vercel.app/recipes/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setRecipe(data);
                setIsOwner(user && user.uid === data.userId);
            });
    };

    const handleLike = () => {
        if (user && recipe.userId !== user.uid) {
            const updatedRecipe = { ...recipe, likeCount: recipe.likeCount + 1 };
            setRecipe(updatedRecipe);

            const likeButton = document.getElementById('like-button');
            likeButton.disabled = true;

            fetch(`https://recipe-book-server-site.vercel.app/recipes/${id}`, {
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

    const handleDelete = () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://recipe-book-server-site.vercel.app/recipes/${id}`, {
                    method: 'DELETE',
                    headers: { 
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ userId: user.uid })
                })
                .then(res => {
                    if (!res.ok) {
                        throw new Error('Failed to delete recipe');
                    }
                    return res.json();
                })
                .then(() => {
                    Swal.fire(
                        'Deleted!',
                        'Your recipe has been deleted.',
                        'success'
                    );
                    navigate('/my-recipes');
                })
                .catch(err => {
                    Swal.fire({
                        title: 'Error!',
                        text: err.message || 'Something went wrong.',
                        icon: 'error',
                    });
                });
            }
        });
    };

    const handleEdit = () => {
        navigate(`/edit-recipe/${id}`);
    };

    return (
        <div className=" w-11/12 lg:w-full mx-auto py-4 lg:p-6">
            {recipe && (
                <div className="bg-white shadow-lg rounded-lg ">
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

                            <div className="md:pl-8 p-6">
                                <div className="flex justify-between items-start mb-3">
                                    <h1 className="text-3xl font-bold text-blue-600">{recipe.title}</h1>
                                    {isOwner && (
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={handleEdit}
                                                className="bg-yellow-500 text-white p-2 rounded-full hover:bg-yellow-600 transition"
                                                title="Edit Recipe"
                                            >
                                                <AiOutlineEdit size={20} />
                                            </button>
                                            <button
                                                onClick={handleDelete}
                                                className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                                                title="Delete Recipe"
                                            >
                                                <AiOutlineDelete size={20} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                                
                                <p className="text-lg text-gray-700 mb-4">{recipe.cuisineType}</p>
                                <p className="text-sm text-gray-500 mb-4">
                                    Preparation Time: {recipe.preparationTime} minutes
                                </p>
                                <p className="text-lg text-gray-800 mb-6"><span className='font-bold'>Ingredients: </span><br /> {recipe.ingredients}</p>
                                <p className="text-lg text-gray-800 mb-6"><span className='font-bold'>Instructions:</span> <br /> {recipe.instructions}</p>
                                <p className="text-lg text-gray-800 mb-6"><span className='font-bold'>Recipe Owner:</span> <br /> {recipe.userName}</p>
                                <p className="flex gap-3.5 text-lg text-gray-800 mb-6"><span className='font-bold'>Recipe Category:</span> <br /> {recipe.categories.map((category, index) => (
                                    <div key={index} className='border-2 rounded-2xl px-3 py-1.5'>{category}</div>
                                ))}</p>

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