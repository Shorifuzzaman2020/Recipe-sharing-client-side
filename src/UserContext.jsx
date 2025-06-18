


import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase.init';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const stored = localStorage.getItem('isLoggedIn');
    return stored === 'true';  // Ensure it's boolean for consistency
  });

  useEffect(() => {
    // Update localStorage whenever isLoggedIn changes
    localStorage.setItem('isLoggedIn', isLoggedIn.toString());
  }, [isLoggedIn]);

  useEffect(() => {
    // Watch authentication state changes and update user state accordingly
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setIsLoggedIn(true);  // If a user is authenticated, mark as logged in
      } else {
        setUser(null);
        setIsLoggedIn(false);  // If no user is authenticated, mark as logged out
      }
      setLoading(false);  // Done loading the user state
    });

    return () => unsubscribe();  // Cleanup on component unmount
  }, []); // Empty array so this runs once when the component is mounted

  return (
    <UserContext.Provider value={{ user, setUser, loading, isLoggedIn, setIsLoggedIn }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
