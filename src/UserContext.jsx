

import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase.init';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const stored = localStorage.getItem('isLoggedIn');
    return stored === 'true'; 
  });

  
  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLoggedIn.toString());
  }, [isLoggedIn]);

  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        
        setUser({
          userId: currentUser.uid, 
          userName: currentUser.displayName || 'Anonymous', 
        });
        setIsLoggedIn(true);
      } else {
        
        setUser(null);
        setIsLoggedIn(false);
      }
      setLoading(false); 
    });

    return () => unsubscribe(); 
  }, [isLoggedIn]);

  return (
    <UserContext.Provider value={{ user, setUser, loading, isLoggedIn, setIsLoggedIn }}>
      {children}
    </UserContext.Provider>
  );
};


export const useUser = () => useContext(UserContext);
