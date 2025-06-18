

import React from 'react';
import Swal from 'sweetalert2';

const AddRecipe = ({ currentUser }) => {
  const handleAddRecipe = (e) => {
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
      likeCount: 0, // Initialize like count to 0
      categories: formData.getAll('categories'),
      userId: currentUser?.uid || 'guest', // Default to 'guest' if currentUser is undefined
      userName: currentUser?.displayName || 'Anonymous', // Default to 'Anonymous' if currentUser is undefined
      createdAt: new Date().toISOString(),
    };

    // Debugging: Log the newRecipe object before sending it to the backend
    console.log('Submitting new recipe:', newRecipe);

    // Send to backend
    fetch('http://localhost:3000/recipes', { // Ensure the URL is correct
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newRecipe),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: 'Recipe added successfully!',
            icon: 'success',
            confirmButtonColor: '#22c55e',
          });
          form.reset();
        }
      })
      .catch((err) => {
        Swal.fire({
          title: 'Error!',
          text: err.message || 'Something went wrong.',
          icon: 'error',
        });
        console.error('Fetch error:', err);
      });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-6">Add a New Recipe</h2>
      <form onSubmit={handleAddRecipe} className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Image */}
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

        {/* Title */}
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

        {/* Ingredients */}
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

        {/* Instructions */}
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

        {/* Cuisine Type */}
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

        {/* Preparation Time */}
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

        {/* Categories */}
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

        {/* Submit */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
          >
            Add Recipe
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddRecipe;


// src/components/AddRecipe.jsx

