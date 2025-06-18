
import React from 'react';
import { Link, useLoaderData, useNavigate } from 'react-router-dom';
import RecipeCard from './RecipeCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Keyboard } from 'swiper/modules'; 
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { useUser } from '../UserContext';  

const Home = () => {
  const topRecipes = useLoaderData();
  const { user } = useUser();  
  const navigate = useNavigate(); 
  // Filter the topRecipes to include only recipes with likeCount > 10
  const filteredRecipes = topRecipes.filter(recipe => recipe.likeCount > 10);

  // Swiper settings for the slider
  const sliderSettings = {
    spaceBetween: 50,
    slidesPerView: 1,
    speed: 500,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: { clickable: true },
    navigation: true,
    keyboard: { enabled: true },
    modules: [Navigation, Pagination, Keyboard],
  };

  // Handle "See All Recipes" click
  const handleSeeAllClick = () => {
    if (user) {
      // If user is logged in, allow fetching all recipes
      navigate('/all-recipes');  // Navigate to the "All Recipes" page
    } else {
      // If user is not logged in, redirect to the login page
      navigate('/login');
    }
  };

  return (
    <div>
      {/* Banner Section with Swiper Slider */}
      <div className="banner w-11/12 mx-auto p-8 bg-blue-100 mt-3 rounded-lg">
        <Swiper {...sliderSettings}>
          <SwiperSlide>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <img className='rounded-lg' src="https://i.ibb.co/0pWRTWMd/best-1.jpg" alt="" />
              </div>
              <div className='py-28'>
                <h1 className='text-3xl font-bold mb-5'>Best Dinner Recipes of All Time</h1>
                <p>If you're looking for tried and true, beloved dinner recipes, you've come to the right place. Pulled from Simply Recipes' list of the most popular recipes of all time, these are dinners our readers have come back to again and again. Once you try them, I'm sure you will, too.</p>
              </div>
            </div>
          </SwiperSlide>

          {/* Other Swiper slides here */}
        </Swiper>
      </div>

      {/* Top Recipes Section */}
      <div className="top-recipes mt-8 mb-6 w-11/12 mx-auto">
        <h2 className='text-3xl text-center font-bold mb-6'>Top Recipes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Map over the filtered recipes */}
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
        <div className='text-center mt-6'>
          {/* Button for See All Recipes with conditional behavior */}
          <button
            onClick={handleSeeAllClick}
            className="btn w-full bg-blue-500 text-white"
          >
            See All Recipes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
