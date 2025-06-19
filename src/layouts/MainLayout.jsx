

import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useUser } from '../UserContext'; 
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase.init';

const MainLayout = () => {
  const { setUser } = useUser(); 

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
      <Outlet /> 
      <Footer />
    </div>
  );
};

export default MainLayout;
