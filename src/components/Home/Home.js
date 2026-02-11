// Home.jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import About from './AboutUs/Aboutus';
import Contact from './Contact/Contact';
import HeroSection from './HeroSection/HeroSection';
import './Home.scss';



const Home = ({ heroRef, aboutRef, contactRef, onNavClick }) => {
  const location = useLocation();

 
  useEffect(() => {
    if (location.state?.scrollTo && onNavClick) {
      onNavClick(location.state.scrollTo);
    }
  }, [location.state, onNavClick]);

  return (
    <div className="HomePage">
      <div ref={heroRef}><HeroSection /></div>
      <div ref={aboutRef}><About /></div>
      <div ref={contactRef}><Contact /></div>
  
    </div>
  );
};

export default Home;
