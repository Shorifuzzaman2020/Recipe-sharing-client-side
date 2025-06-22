import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useUser } from "../UserContext";

const EditRecipe = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useUser();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://recipe-book-server-site.vercel.app/recipes/${id}`)
            .then(res => res.json())
            .then(data => {
                if (data.userId !== user?.uid) {
                    navigate('/');
                    return;
                }
                setRecipe(data);
                setLoading(false);
            });
    }, [id, user, navigate]);

    const handleUpdateRecipe = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const updatedRecipe = {
            image: formData.get('image'),
            title: formData.get('title'),
            ingredients: formData.get('ingredients'),
            instructions: formData.get('instructions'),
            cuisineType: formData.get('cuisineType'),
            preparationTime: parseInt(formData.get('preparationTime')),
            categories: formData.getAll('categories'),
            userId: user.uid
        };

        setLoading(true);

        try {
            const response = await fetch(`https://recipe-book-server-site.vercel.app/recipes/update/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedRecipe),
            });

            if (!response.ok) {
                throw new Error('Failed to update recipe');
            }

            Swal.fire({
                title: "Recipe updated successfully!",
                icon: "success",
                confirmButtonColor: "#22c55e",
            });
            navigate(`/my-recipes`);
        } catch (err) {
            Swal.fire({
                title: "Error!",
                text: err.message || "Something went wrong.",
                icon: "error",
            });
            console.error("Update error:", err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="text-center py-12">Loading recipe...</div>;
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold text-center mb-6">Edit Recipe</h2>
            <form onSubmit={handleUpdateRecipe} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Form fields pre-filled with recipe data */}
                <div>
                    <label className="block mb-1 font-medium">Image URL</label>
                    <input
                        type="text"
                        name="image"
                        defaultValue={recipe.image}
                        className="w-full border px-3 py-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">Title</label>
                    <input
                        type="text"
                        name="title"
                        defaultValue={recipe.title}
                        className="w-full border px-3 py-2 rounded"
                        required
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block mb-1 font-medium">Ingredients</label>
                    <textarea
                        name="ingredients"
                        defaultValue={recipe.ingredients}
                        className="w-full border px-3 py-2 rounded"
                        rows="3"
                        required
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block mb-1 font-medium">Instructions</label>
                    <textarea
                        name="instructions"
                        defaultValue={recipe.instructions}
                        className="w-full border px-3 py-2 rounded"
                        rows="4"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">Cuisine Type</label>
                    <select 
                        name="cuisineType" 
                        defaultValue={recipe.cuisineType}
                        className="w-full border px-3 py-2 rounded" 
                        required
                    >
                        <option value="Italian">Italian</option>
                        <option value="Mexican">Mexican</option>
                        <option value="Indian">Indian</option>
                        <option value="Chinese">Chinese</option>
                        <option value="Others">Others</option>
                    </select>
                </div>

                <div>
                    <label className="block mb-1 font-medium">Preparation Time (minutes)</label>
                    <input
                        type="number"
                        name="preparationTime"
                        defaultValue={recipe.preparationTime}
                        className="w-full border px-3 py-2 rounded"
                        required
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block mb-2 font-medium">Categories</label>
                    <div className="flex flex-wrap gap-4">
                        {['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegan'].map((cat) => (
                            <label key={cat} className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    name="categories"
                                    value={cat}
                                    defaultChecked={recipe.categories.includes(cat)}
                                    className="accent-green-500"
                                />
                                <span>{cat}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="md:col-span-2">
                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                        disabled={loading}
                    >
                        {loading ? 'Updating...' : 'Update Recipe'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditRecipe;