

import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useUser } from "../UserContext";

const AddRecipe = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleAddRecipe = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const newRecipe = {
      image: formData.get('image'),
      title: formData.get('title'),
      ingredients: formData.get('ingredients'),
      instructions: formData.get('instructions'),
      cuisineType: formData.get('cuisineType'),
      preparationTime: parseInt(formData.get('preparationTime')),
      likeCount: 0,
      categories: formData.getAll('categories'),
      userId: user.uid, // Changed to uid to match backend
      userName: user.displayName,
      createdAt: new Date().toISOString(),
    };

    setLoading(true);

    try {
      const response = await fetch("https://recipe-book-server-site.vercel.app/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRecipe),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      if (data.insertedId) {
        Swal.fire({
          title: "Recipe added successfully!",
          icon: "success",
          confirmButtonColor: "#22c55e",
        });
        form.reset();
        navigate("/my-recipes");
      } else {
        throw new Error("Recipe insertion failed");
      }
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: err.message || "Something went wrong.",
        icon: "error",
      });
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-6">Add a New Recipe</h2>
      <form onSubmit={handleAddRecipe} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Form fields remain unchanged */}
        <div>
          <label className="block mb-1 font-medium">Image URL</label>
          <input
            type="text"
            name="image"
            className="w-full border px-3 py-2 rounded"
            placeholder="Enter image URL"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            name="title"
            className="w-full border px-3 py-2 rounded"
            placeholder="Recipe title"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Ingredients</label>
          <textarea
            name="ingredients"
            className="w-full border px-3 py-2 rounded"
            rows="3"
            placeholder="List ingredients"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Instructions</label>
          <textarea
            name="instructions"
            className="w-full border px-3 py-2 rounded"
            rows="4"
            placeholder="How to prepare..."
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Cuisine Type</label>
          <select name="cuisineType" className="w-full border px-3 py-2 rounded" required>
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
            className="w-full border px-3 py-2 rounded"
            placeholder="e.g. 30"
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
            {loading ? 'Adding...' : 'Add Recipe'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddRecipe;