import React from "react";
import { useParams } from "react-router-dom";
import boxes from "../Components/boxesData.js";
import "../style.css";
import AmazonNavbar from "../Components/AmazonNavbar.jsx";
import { useCart } from "../Components/CartContext.jsx"; // ✅ useCart, not CartContext

const CategoryPage = () => {
    const { category } = useParams();
    const { addToCart } = useCart(); // ✅ use the hook

    // Remove "/" before comparing
    const box = boxes.find((b) => b.link.replace("/", "") === category);

    if (!box) {
        return (
            <div className="p-6 text-center">
                <h2 className="text-2xl font-bold text-red-600">Category not found</h2>
                <p className="text-gray-600 mt-2">Please go back and try again.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-hidden">
            <AmazonNavbar />
            <div className="cbox p-8 relative">
                {/* Title */}
                <h1 className="grid-title text-3xl font-bold mb-8 text-gray-800">
                    {box.title}
                </h1>

                {/* Product Grid */}
                <div className="dash grid sm:grid-cols-2 md:grid-cols-4 gap-6 min-h-[610px]">
                    {box.images.map((img, i) => (
                        <div
                            key={i}
                            className="border rounded-xl p-4 shadow-md hover:shadow-lg transition bg-white"
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-73 object-contain rounded-md mb-4"
                            />
                            <h2 className="text-lg font-semibold mb-2">{img.alt}</h2>
                            <p className="text-gray-600 text-sm mb-2">
                                Lorem ipsum product description for {img.alt}.
                            </p>
                            <p className="text-xl font-bold text-green-600 mb-3">
                                ${img.price}
                            </p>
                            <button
                                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 px-4 rounded-lg transition"
                                onClick={() => addToCart({ ...img, id: i })} // ✅ pass proper item
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CategoryPage;