import React, { useState } from "react";
import CustomerReviews from "./CustomerReviews";
import Collection from "./Collection";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import video from "../assets/Bags.mp4";
import Typewriter from "typewriter-effect";
import { Link } from "react-router-dom"; // Import Link from react-router-dom for navigation

function HomePage() {
  const [videoLoaded, setVideoLoaded] = useState(false); // Track video load state

  // Simulate a loading delay for the video (adjust if necessary)
  const handleVideoLoad = () => {
    setVideoLoaded(true);
  };

  return (
    <>
      <section className="relative h-screen flex items-center justify-center">
        <video
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover"
          onCanPlayThrough={handleVideoLoad}
        >
          <source src={video} type="video/mp4" />
        </video>
        {!videoLoaded && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="text-white text-xl">Loading video...</div>
          </div>
        )}
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center text-white px-4">
          {/* Typewriter effect for different words */}
          <h1 className="text-5xl md:text-7xl font-serif mb-4">
            <Typewriter 
              options={{
                strings: ["Elegance in Every Carry", "Luxury Redefined", "Style Meets Functionality"],
                autoStart: true,
                loop: true,
                cursor: "|",
                cursorStyle: "|",
                typeSpeed: 70,
                deleteSpeed: 50,
                delaySpeed: 1500
              }}
            />
          </h1>
          <p className="text-xl md:text-2xl mb-4">
            Discover our exclusive collection of luxury handbags
          </p>
          {/* Updated button with React Router Link */}
          <Link to="/collection">
            <button className="mt-8 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full transition-colors">
              Shop Now
            </button>
          </Link>
        </div>
      </section>

      <Collection />
      <CustomerReviews />
    </>
  );
}

export default HomePage;
