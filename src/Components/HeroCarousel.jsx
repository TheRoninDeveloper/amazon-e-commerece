import React, { useState, useEffect } from "react";
import "../style.css";
import GridBoxes from "./GridBoxes.jsx";

const images = [
    {
        src: "https://m.media-amazon.com/images/I/61Yx5-N155L._SX3000_.jpg" ,
        alt: "Kids",
        link: "/kids",
    },
    {
        src: "/images/gaming.jpg",
        alt: "Gaming",
        link: "/gaming",
    },
    {
        src: "https://m.media-amazon.com/images/I/619geyiQI5L._SX3000_.jpg",
        alt: "Kitchen",
        link: "/kitchen",
    },
    {
        src: "https://m.media-amazon.com/images/I/81hIlE5xocL._SX3000_.jpg",
        alt: "Fashion",
        link: "/fashion",
    },
];

const HeroCarousel = () => {
    const [current, setCurrent] = useState(0);

    // Auto-slide every 4s
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((previdx) => (previdx + 1) % images.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () =>
        setCurrent((previdx) => (previdx + 1) % images.length);
    const prevSlide = () =>
        setCurrent((previdx) => (previdx - 1 + images.length) % images.length);

    return (
        <>
            {/* Carousel */}
            <div className="boxer relative mx-auto h-[550px] md:h-[750px] overflow-hidden  ">
                {/* Images */}
                {images.map((item, index) => (
                    <a
                        key={index}
                        href={item.link}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                            index === current ? "opacity-100 z-20" : "opacity-0 z-10"
                        }`}
                    >
                        <img
                            src={item.src}
                            alt={item.alt}
                            className="w-full h-full object-cover cursor-pointer"
                        />
                    </a>
                ))}

                {/* Fades */}
                <div className="absolute bottom-0 left-0 w-full h-[330px]  bg-gradient-to-t from-white via-white/70 to-transparent z-30 pointer-events-none" />

                {/* Left Arrow */}
                <button
                    onClick={prevSlide}
                    className="absolute left-5 top-1/2 -translate-y-1/2 bg-gray-800/50 text-white p-3 rounded-full hover:bg-gray-800 z-40"
                >
                    ❮
                </button>

                {/* Right Arrow */}
                <button
                    onClick={nextSlide}
                    className="absolute right-5 top-1/2 -translate-y-1/2 bg-gray-800/50 text-white p-3 rounded-full hover:bg-gray-800 z-40"
                >
                    ❯
                </button>

                {/* Dots */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-2 z-40">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`w-3 h-3 rounded-full ${
                                current === index ? "bg-white" : "bg-gray-400"
                            }`}
                        ></button>
                    ))}
                </div>
            </div>

            {/* Grid below carousel, pulled up */}
            <div className="absolute top-1/2 -mt-32 z-30">
                <GridBoxes />
            </div>
        </>
    );
};

export default HeroCarousel;