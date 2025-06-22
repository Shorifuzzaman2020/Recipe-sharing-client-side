import React, { useState } from 'react';
import { AiOutlineEdit, AiOutlineDelete, AiOutlineLike } from 'react-icons/ai';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../UserContext';

const MyRecipesCard = ({ recipe, onDelete }) => {
    const { user } = useUser();
    const navigate = useNavigate();
    const [isOwner, setIsOwner] = useState(user && user.uid === recipe.userId);

    const handleLike = () => {
        if (user && recipe.userId !== user.uid) {
            const updatedRecipe = { ...recipe, likeCount: recipe.likeCount + 1 };

            fetch(`https://recipe-book-server-site.vercel.app/recipes/${recipe._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ likeCount: updatedRecipe.likeCount }),
            })
                .then((res) => res.json())
                .then(() => {
                    // Optionally update the local state
                    recipe.likeCount = updatedRecipe.likeCount;
                })
                .catch((err) => {
                    Swal.fire({
                        title: 'Error!',
                        text: err.message || 'Something went wrong.',
                        icon: 'error',
                    });
                    console.error('Error:', err);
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
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://recipe-book-server-site.vercel.app/recipes/${recipe._id}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ userId: user.uid }),
                })
                    .then((res) => res.json())
                    .then(() => {
                        Swal.fire('Deleted!', 'Your recipe has been deleted.', 'success');

                        onDelete(recipe._id);
                    })
                    .catch((err) => {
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
        navigate(`/edit-recipe/${recipe._id}`);
    };

    return (
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <div className="relative">
                <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-72 object-cover rounded-t-lg"
                />
                <div className="absolute top-2 right-2 bg-black text-white px-3 py-1 rounded-full">
                    {recipe.likeCount} Likes
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-xl font-bold text-blue-600">{recipe.title}</h3>
                <p className="text-sm text-gray-600">{recipe.cuisineType}</p>
                <p className="text-sm text-gray-500">Prep time: {recipe.preparationTime} min</p>

                
                <p className="text-lg text-gray-800 mb-6"><span className='font-bold'>Ingredients: </span><br /> {recipe.ingredients}</p>
                <p className="text-lg text-gray-800 mb-6"><span className='font-bold'>Instructions:</span> <br /> {recipe.instructions}</p>
                <p className="text-lg text-gray-800 mb-6"><span className='font-bold'>Recipe Owner:</span> <br /> {recipe.userName}</p>
                <p className="flex gap-3.5 text-lg text-gray-800 mb-6"><span className='font-bold'>Recipe Category:</span> <br /> {recipe.categories.map((category, index) => (
                    <div key={index} className='border-2 rounded-2xl px-3 py-1.5'>{category}</div>
                ))}</p>

                {isOwner && (
                    <div className="flex justify-between gap-2">
                        <button
                            onClick={handleEdit}
                            className="bg-yellow-500 text-white py-2 px-4 rounded-full hover:bg-yellow-600"
                        >
                            <AiOutlineEdit size={20} />
                        </button>
                        <button
                            onClick={handleDelete}
                            className="bg-red-500 text-white py-2 px-4 rounded-full hover:bg-red-600"
                        >
                            <AiOutlineDelete size={20} />
                        </button>
                        <button
                            onClick={handleLike}
                            disabled={recipe.userId === user?.uid}
                            className={`${recipe.userId === user?.uid
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-blue-500 hover:bg-blue-600'
                                } text-white py-2 px-4 rounded-full`}
                        >
                            <AiOutlineLike size={20} />
                        </button>
                    </div>
                )}
                
            </div>
        </div>
    );
};

export default MyRecipesCard;
