import './HeroSection.scss';

import img1 from "../../../imgs/img1.jpg";

import img3 from "../../../imgs/img3.jpg";
import img4 from "../../../imgs/img4.jpg";
import { useEffect, useState } from 'react';
import { WOW } from "wowjs";


const HeroSection = () => {
  const images = [img1, img3, img4];
  const [index, setIndex] = useState(0);
  
  useEffect(() => {
    new WOW().init();

  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const handleStart = () => {
    window.location.href = "/register";
  };


  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${images[index]})` }}
    >
      <div className="hero__overlay wow animate__animated animate__fadeInUp">
        <div className="hero__content">
          <h1 className="hero__title">Preserve Your Family Legacy</h1>

          <p className="hero__text">
            Build your family tree, save birthdays and special occasions,
            and keep the memories of your loved ones alive – in moments
            of joy and in times of remembrance.
          </p>

          <p className="hero__text">
            Family is more than names… it is history, love, and stories
            that deserve to last forever.
          </p>

          <button className="hero__btn" onClick={handleStart}>
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
