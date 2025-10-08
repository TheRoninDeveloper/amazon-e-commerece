import React from "react";
import "../style.css"
const products = [
    { src: "https://m.media-amazon.com/images/I/817WrflosJL._AC_SY200_.jpg", link: "#" },
    { src: "https://m.media-amazon.com/images/I/81Yv7Z2RnTL._AC_SY200_.jpg", link: "#" },
    { src: "https://m.media-amazon.com/images/I/61xY6mHkRLL._AC_SY200_.jpg", link: "#" },
    { src: "https://m.media-amazon.com/images/I/81vVKJZKLOL._AC_SY200_.jpg", link: "#" },
    { src:  "https://m.media-amazon.com/images/I/61d46oYQgdL._AC_SY200_.jpg", link: "#" },
    { src: "https://m.media-amazon.com/images/I/81lNhitd2KL._AC_SY200_.jpg", link: "#" },
    { src: "https://m.media-amazon.com/images/I/61C5t1ltM5L._AC_SY200_.jpg", link: "#" },
    { src: "https://m.media-amazon.com/images/I/81Kdx8w4DrL._AC_SY200_.jpg", link: "#" },
    { src: "https://m.media-amazon.com/images/I/71pJuxRFm3L._AC_SY200_.jpg" , link: "#" },
    { src: "https://m.media-amazon.com/images/I/91OtnFAh2IL._AC_SY200_.jpg", link: "#"},
    { src: "https://m.media-amazon.com/images/I/714jxrOoXKL._AC_SY200_.jpg" , link: "#" },
    { src: "https://m.media-amazon.com/images/I/81lNhitd2KL._AC_SY200_.jpg", link: "#" },
    { src: "https://m.media-amazon.com/images/I/71yo3bmyBnL._AC_SY200_.jpg", link: "#"},
];

export default function ProductCarousel() {
    return (
        <div className=" scroller bg-white border border-gray-300 p-4 relative rounded-lg shadow-lg">
            {/* Title */}
            <h2 className="text-lg font-bold mb-3 ">Top picks for Pakistan</h2>

            {/* Scrollable row */}
            <div className="relative">
                <div
                    className="carousel-scroll flex space-x-4 overflow-x-auto scroll-smooth overflow-y-hidden"
                >
                    {products.map((p, i) => (
                        <a key={i} href={p.link} className="flex-shrink-0">
                            <img
                                src={p.src}
                                alt={`Product ${i + 1}`}
                                className="product h-48 w-48 object-contain hover:scale-105 transition-transform"
                            />
                        </a>
                    ))}
                </div>

                {/* Left button */}
                <button
                    className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-200 hover:bg-gray-300 shadow-md rounded-full p-2"
                    onClick={() => {
                        document.querySelector(".carousel-scroll").scrollBy({
                            left: -300,
                            behavior: "smooth",
                        });
                    }}
                >
                    ◀
                </button>

                {/* Right button */}
                <button
                    className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-200 hover:bg-gray-300 shadow-md rounded-full p-2"
                    onClick={() => {
                        document.querySelector(".carousel-scroll").scrollBy({
                            left: 300,
                            behavior: "smooth",
                        });
                    }}
                >
                    ▶
                </button>
            </div>
        </div>
    );
}