

import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';  
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useUser } from '../UserContext'; 
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase.init';

const MainLayout = () => {
  const { setUser } = useUser();
  const [error, setError] = useState(false);  
  const location = useLocation();  

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, [setUser]);

  
  useEffect(() => {
    setError(false);  
  }, [location]);

  
  const handleError = (e) => {
    console.error(e);
    setError(true); 
  };

  
  useEffect(() => {
    try {
      
      throw new Error("Simulated error occurred");
    } catch (e) {
      handleError(e);
    }
  }, []);

  return (
    <div>
      {!error && <Navbar />}  
      <Outlet />  
      {!error && <Footer />}  
    </div>
  );
};

export default MainLayout;
