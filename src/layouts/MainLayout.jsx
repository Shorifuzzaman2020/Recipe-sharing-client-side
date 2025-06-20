
import { useEffect } from 'react';
import { Outlet, useMatches } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useUser } from '../UserContext';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase.init';

const MainLayout = () => {
  const { setUser } = useUser();
  
  const matches = useMatches();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user ? user : null);
    });
    return () => unsubscribe();
  }, [setUser]);

 
  const isErrorPage = matches.some(
    (match) => match.route?.path === '*' 
  );

  return (
    <div>
      {!isErrorPage && <Navbar />}
      <Outlet />
      {!isErrorPage && <Footer />}
    </div>
  );
};

export default MainLayout;