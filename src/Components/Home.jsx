import React from 'react';
import AmazonNavbar from "./AmazonNavbar.jsx";
import HeroCarousel from "./HeroCarousel.jsx";
import ProductCarousel from "./ProductCarousel.jsx";

const Home = () => {
    return (
         <div>
             <AmazonNavbar/>
            <HeroCarousel/>
            <div className="relative z-30 mt-[520px]"><ProductCarousel/></div>

         </div>
    );
};

export default Home;