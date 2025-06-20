
import React, { useState, useEffect } from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import RecipeCard from './RecipeCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Typewriter from 'typewriter-effect';
import { Fade } from 'react-awesome-reveal';

const Home = () => {
    const topRecipes = useLoaderData();
    const filteredRecipes = topRecipes;

    const articles = [
        {
            image: "https://i.ibb.co/rGgmLvNw/basic-subzee-600x503.png",
            title: "Basic Sabzee (Curried Vegetables)",
            description: "This recipe is the foundation for making a gravy-based sabzee with the vegetable of your choice. For best flavor, grind your own spices with an electric coffee grinder or mortar and pestle. You will find different vegetables are better complemented with different spice combinations. For example, cauliflower and potatoes beg for ginger and coriander. Potatoes and black mustard seed are also a fine couple. Fresh lemon juice and/or tamarind concentrate give a perfect tangy flavor to eggplant. Turmeric and whole spices need to cook in oil so that their healing essences may be released and readily absorbed. A few good vegetable combinations to try are: Cauliflower with Peppers, Potatoes and Peas, Mushrooms and Peas, or Eggplant and Potatoes. Contrasts in color, taste, and texture make the sabzee more pleasing to the senses. It’s also a good idea to limit the dish to one or two main vegetables so their flavor may be fully appreciated.",
        },
        {
            image: "https://i.ibb.co/LDw4pB16/hotchicksing-Dyc95d-Ku-Gp4-unsplash-600x400.jpg",
            title: "Mango Lassi",
            description: "Mango Lassi is a delicious, cooling, and refreshing beverage that can help correct liver and menstrual disorders, as well as poor eyesight. The yogurt in this recipe helps balance the acidity of the mango to aid in digestion.Ingredients cups homemade yogurt medium ripe mangoes Tbsp maple syrup or honey ice cubes tsp rose water (optional) IntructionsPeel and slice mangoes.Put all ingredients in the blender and blend at high speed until smooth.",
        },
        {
            image: "https://i.ibb.co/8DcBBbmY/kate-mishchankova-Jx-TRh-UQC5-Ew-unsplash-600x400.jpg",
            title: "Golden Milk: Healing Tonic for Vitality and Flexibility",
            description: "Anyone that’s attended a 3HO event can testify to the fact that Golden Milk is a fan favorite for Kundalini yogis. Known to relieve the joints after long times spent in meditation, the healing tonic is as delicious as it is beneficial. Golden Milk is easy to prepare, which makes it well fit for an at-home self-care staple. It’s a warm drink made of milk, turmeric, and often black pepper or honey. ¼ – 1 teaspoon turmeric cup water ounces whole milk or milk alternative tablespoons raw almond oil or other healthy oil Honey to taste 1 cardamom pod",
        },
        {
            image: "https://i.ibb.co/S71vs58m/peter-schad-e-LSmo-VXKd-F8-unsplash-600x400.jpg",
            title: "Solstice Potato Soup",
            description: `In Kundalini Yoga, food is very important. The Winter and Summer Solstices are seen energetically as a New Year, and are the perfect time to cleanse. The Solstice Potato soup is slightly alkalizing to the body, keeping the body healthy and light, and the mind clear for sadhana. Ingredients
            1 quart potatoes sliced 
            1 quart celery sliced 
            1 quart onions sliced 
            1/8 cup raw minced garlic 
            1/8 cup cooking oil 
            2 tablespoons chilé powder 
            1 tablespoon turmeric 
            1 tablespoon cumin 
            1 tablespoon coriander 
            Pinch of cayenne Salt
            Intructions
            Layer the vegetables in a large pot with the potatoes on the bottom. Fill with water and add salt.
            Bring to a boil and cook until vegetables are tender.
            Meanwhile, sauté the chilé powder, turmeric, cumin, coriander, and cayenne in the cooking oil and then add to the soup.
            Add garlic at the end before serving.`,
        },
    ];

    const [expanded, setExpanded] = useState(Array(articles.length).fill(false));
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    const handleReadMore = (index) => {
        const updatedExpanded = [...expanded];
        updatedExpanded[index] = !updatedExpanded[index];
        setExpanded(updatedExpanded);
    };

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    };

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark'); // Add 'dark' class to root element
        } else {
            document.documentElement.classList.remove('dark'); // Remove 'dark' class from root element
        }
    }, [theme]);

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
        <div className={`min-h-screen ${theme === 'light' ? 'bg-white text-black' : 'bg-gray-800 text-white'} transition-all duration-300`}>
            <div className="text-center mb-4 pt-4">
                <button
                    onClick={toggleTheme}
                    className="bg-gray-800 dark:bg-gray-600 text-white p-2 rounded-lg transition-all duration-300 hover:bg-gray-700 dark:hover:bg-gray-500"
                >
                    {theme === 'light' ? '🌙 Switch to Dark Mode' : '☀️ Switch to Light Mode'}
                </button>
            </div>

            <div className="banner w-11/12 mx-auto p-8 bg-blue-100 dark:bg-gray-700 mt-3 rounded-lg">
                <Swiper {...sliderSettings}>
                    <SwiperSlide>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <div>
                                <img className='rounded-lg' src="https://i.ibb.co/0pWRTWMd/best-1.jpg" alt="" />
                            </div>
                            <div className='py-28'>
                                <Fade>
                                    <h1 className='text-3xl font-bold mb-5 text-black'>Best Dinner Recipes of All Time</h1>
                                </Fade>
                                <Fade cascade>
                                    <p className='text-black'>
                                        <span>If you're looking for tried and true,</span> <span> beloved dinner recipes, </span><span>you've come to the right place.</span>
                                        <span> Pulled from Simply Recipes'</span><span> list of the most popular recipes </span><span>of all time, these are dinners</span>
                                        <span> our readers have come back to again</span><span> and again. Once you try </span><span>them, I'm sure you will, too.</span>
                                    </p>
                                </Fade>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <div>
                                <img className='rounded-lg' src="https://i.ibb.co/FLVKn0CT/best-2.jpg" alt="" />
                            </div>
                            <div className='py-28'>
                                <h1 className='text-3xl font-bold mb-5 text-black'>Best-Ever Potato Latkes</h1>
                                <p className='text-black'>Niki Russ Federman of New York City deli Russ & Daughters makes her crisp, delicious latke recipe with both shredded onion and finely chopped scallions. The resulting potato latkes deliver a satisfying crunch and are a terrific vehicle for any number of accompaniments. We recommend the classic applesauce and sour cream, along with smoked salmon and salmon roe — or whatever creative latke toppings you desire.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <div>
                                <img className='rounded-lg' src="https://i.ibb.co/bjRGT4fS/best-3.jpg" alt="" />
                            </div>
                            <div className='py-28'>
                                <h1 className='text-3xl font-bold mb-5 text-black'>Ground Beef Recipes That Make Dinner A Snap</h1>
                                <p className='text-black'>Ground beef recipes are a weeknight favorite for so many reasons. To start, ground beef is inexpensive, cooks up fast, and can be used in endless delicious ways. This versatile protein is a staple in our meal rotation, but it can be all too easy to fall into a weeknight dinner rut, especially when all the kids want is mac and cheese. If your creativity extends little past Bolognese sauce and tacos, we've got you covered with creative hamburger meat recipes that the whole family will love.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

            <div className="top-recipes text-black mt-8 mb-6 w-11/12 mx-auto">
                <h2 className={`text-3xl text-center font-bold mb-6 ${theme === 'light' ? 'text-black' : 'text-white'}`}>
                    <Typewriter
                        options={{
                            strings: ['Top Recipes are here'],
                            autoStart: true,
                            loop: true,
                        }}
                    />
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {filteredRecipes.map(recipe => (
                        <RecipeCard key={recipe._id} recipe={recipe} />
                    ))}
                </div>
                <div className='text-center mt-6'>
                    <Link 
                        to="/all-recipes" 
                        className="btn w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors duration-300 dark:bg-blue-600 dark:hover:bg-blue-700"
                    >
                        See All Recipes
                    </Link>
                </div>
            </div>

            <div className="container w-11/12 mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-center dark:text-white">Must Read Articles About Vegetarian Recipes</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {articles.map((article, index) => (
                        <div 
                            key={index} 
                            className="max-w-sm rounded-lg overflow-hidden shadow-lg bg-white dark:bg-gray-700 transition-all duration-300 hover:shadow-xl"
                        >
                            <img className="w-full h-48 object-cover" src={article.image} alt={article.title} />
                            <div className="p-6">
                                <h2 className="text-2xl font-semibold mb-4 dark:text-white">{article.title}</h2>
                                <p className="text-gray-600 dark:text-gray-300 text-base">
                                    {expanded[index] ? article.description : article.description.substring(0, 150) + '...'}
                                </p>
                                <button
                                    onClick={() => handleReadMore(index)}
                                    className="mt-4 text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 focus:outline-none transition-colors duration-300"
                                >
                                    {expanded[index] ? 'Show Less' : 'Read More'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className='mt-8 pb-6'>
                <h1 className='text-3xl font-bold text-center dark:text-white'>Own Recipe adding process</h1>
                <div className='container w-11/12 mx-auto bg-blue-100 dark:bg-gray-700 p-4 rounded-lg mt-4'>
                    <Fade>
                        <h1 className='text-xl font-bold text-center mb-4 text-black'> Please Register and post your own recipes here!</h1>
                    </Fade>
                    <Fade cascade>
                        <p className='text-xl mb-2 text-black'>Step-1: Register to the side with your name, email, and password then log in to the site or Log in with google account.</p>
                        <p className='text-xl mb-2 text-black'>Step-2: Add your own recipe by providing form fill up using add recipe menu</p>
                        <p className='text-xl mb-2 text-black'>Step-3: Now, You can check your own recipes by clicking My Recipes menu. You like to the others recipes but not your own recipes.</p>
                        <p className='text-xl mb-2 text-black'>Step-5: You can see Recipe Details by clicking on See Details button.</p>
                    </Fade>
                </div>
            </div>
        </div>
    );
};

export default Home;
