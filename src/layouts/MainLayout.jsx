

import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom'; // Correct import for Outlet
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useUser } from '../UserContext'; // Correct usage of useUser
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase.init';

const MainLayout = () => {
  const { setUser } = useUser(); // Now you can access setUser properly

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
        console.log(user);
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, [setUser]);

  return (
    <div>
      <Navbar />
      <Outlet /> {/* Outlet will render child components like Home, RecipeDetails, etc. */}
      <Footer />
    </div>
  );
};

export default MainLayout;
