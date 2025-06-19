
import React from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import RecipeCard from './RecipeCard';
import { Swiper, SwiperSlide } from 'swiper/react'; 
import { Navigation, Pagination, Keyboard } from 'swiper/modules'; 
import 'swiper/css'; 
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Home = () => {
  const topRecipes = useLoaderData();
  const filteredRecipes = topRecipes
    .filter(recipe => recipe.likeCount > 10)
    .sort((a, b) => b.likeCount - a.likeCount)
    .slice(0, 6);
  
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

  return (
    <div>
      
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

          <SwiperSlide>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <img className='rounded-lg' src="https://i.ibb.co/FLVKn0CT/best-2.jpg" alt="" />
              </div>
              <div className='py-28'>
                <h1 className='text-3xl font-bold mb-5'>Best-Ever Potato Latkes</h1>
                <p>Niki Russ Federman of New York City deli Russ & Daughters makes her crisp, delicious latke recipe with both shredded onion and finely chopped scallions. The resulting potato latkes deliver a satisfying crunch and are a terrific vehicle for any number of accompaniments. We recommend the classic applesauce and sour cream, along with smoked salmon and salmon roe — or whatever creative latke toppings you desire.</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <img className='rounded-lg' src="https://i.ibb.co/bjRGT4fS/best-3.jpg" alt="" />
              </div>
              <div className='py-28'>
                <h1 className='text-3xl font-bold mb-5'>Ground Beef Recipes That Make Dinner A Snap</h1>
                <p>Ground beef recipes are a weeknight favorite for so many reasons. To start, ground beef is inexpensive, cooks up fast, and can be used in endless delicious ways. This versatile protein is a staple in our meal rotation, but it can be all too easy to fall into a weeknight dinner rut, especially when all the kids want is mac and cheese. If your creativity extends little past Bolognese sauce and tacos, we've got you covered with creative hamburger meat recipes that the whole family will love.</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      
      <div className="top-recipes mt-8 mb-6 w-11/12 mx-auto">
        <h2 className='text-3xl text-center font-bold mb-6'>Top Recipes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
        <div className='text-center mt-6'>
            <Link to="/all-recipes" className="btn w-full bg-blue-500 text-white">See All Recipes</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

