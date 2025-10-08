import React from "react";
import '../style.css'
import {Link} from "react-router-dom";
const boxes = [
    {
        title: "Get your game on",
        link: "/gaming",
        images: [
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/Stores-Gaming/FinalGraphics/Fuji_Gaming_store_Dashboard_card_1x_EN._SY304_CB564799420_.jpg", alt: "Gaming" }
        ],
        footer: "Shop gaming"
    },
    {
        title: "Shop Fashion for less",
        link: "/fashion",
        images: [
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AMAZON_FASHION/2022/SITE_FLIPS/SPR_22/GW/DQC/DQC_APR_TBYB_W_BOTTOMS_1x._SY116_CB624172947_.jpg", alt: "Jeans under $50" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AMAZON_FASHION/2022/SITE_FLIPS/SPR_22/GW/DQC/DQC_APR_TBYB_W_TOPS_1x._SY116_CB623353881_.jpg", alt: "Tops under $25" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AMAZON_FASHION/2022/SITE_FLIPS/SPR_22/GW/DQC/DQC_APR_TBYB_W_DRESSES_1x._SY116_CB623353881_.jpg", alt: "Dresses under $30" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AMAZON_FASHION/2022/SITE_FLIPS/SPR_22/GW/DQC/DQC_APR_TBYB_W_SHOES_1x._SY116_CB624172947_.jpg", alt: "Shoes under $50" }
        ],
        footer: "See all deals"
    },
    {
        title: "Shop for your home essentials",
        link: "/home",
        images: [
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Sept/CleaningTool_1x._SY116_CB563137408_.jpg",alt : "Cleaning Tools" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Sept/HomeStorage_1x._SY116_CB563137408_.jpg", alt: "Home Storage" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Sept/HomeDecor_1x._SY116_CB563137408_.jpg", alt: "Home Decor" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Sept/Bedding_1x._SY116_CB563137408_.jpg", alt: "Bedding" }
        ],
        footer: "Discover more in Home"
    },
    {
        title: "Refresh your space",
        link: "/refresh",
        images: [
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/launchpad/2023/Gateway/January/DesktopQuadCat_186x116_LP-HP_B08MYX5Q2W_01.23._SY116_CB619238939_.jpg", alt: "Dining" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/launchpad/2023/Gateway/January/DesktopQuadCat_186x116_home_B08RCCP3HV_01.23._SY116_CB619238939_.jpg", alt: "Home" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/launchpad/2023/Gateway/January/DesktopQuadCat_186x116_kitchen_B0126LMDFK_01.23._SY116_CB619238939_.jpg", alt: "Kitchen" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/launchpad/2023/Gateway/January/DesktopQuadCat_186x116_health-beauty_B07662GN57_01.23._SY116_CB619238939_.jpg", alt: "Health and Beauty" }
        ],
        footer: "See more"
    },
    {
        title: "New home arrivals under $50",
        link: "/new-home",
        images: [
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HomeLifestyle/HomeSummerFlip/Homepage/QuadCards/Home_Flip_Summer_2024_315_HP_NewArrivals_QuadCard_D_01_1x._SY116_CB555960040_.jpg", alt: "Kitchen & Dining" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HomeLifestyle/HomeSummerFlip/Homepage/QuadCards/Home_Flip_Summer_2024_316_HP_NewArrivals_QuadCard_D_02_1x._SY116_CB555960040_.jpg" , alt: "Home Improvement" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HomeLifestyle/HomeSummerFlip/Homepage/QuadCards/Home_Flip_Summer_2024_317_HP_NewArrivals_QuadCard_D_03_1x._SY116_CB555960040_.jpg", alt: "Décor" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HomeLifestyle/HomeSummerFlip/Homepage/QuadCards/Home_Flip_Summer_2024_318_HP_NewArrivals_QuadCard_D_04_1x._SY116_CB555960040_.jpg", alt: "Bedding & Bath" }
        ],
        footer: "Shop the latest from Home"
    },
    {
        title: "Top categories in Kitchen appliances",
        link: "/kitchen",
        images: [
            { src: "https://m.media-amazon.com/images/I/313wAT6Iy2L._SY160_.jpg", alt: "Cooker" },
            { src: "https://m.media-amazon.com/images/I/21W7-lndINL._SY75_.jpg", alt: "Coffee" },
            { src: "https://m.media-amazon.com/images/I/21B-NkA9p-L._SY75_.jpg", alt: "Pots and Pans" },
            { src: "https://m.media-amazon.com/images/I/217GQ1a2QzL._SY75_.jpg", alt: "Kettles" }
        ],
        footer: "Explore all products in Kitchen"
    },
    {
        title: "Fashion trends you like",
        link: "/fashion-trends",
        images: [
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AMAZON_FASHION/2023/LuxuryStores/Spring-23/GW/Quad_Cards/Spring/LSS23_SPRING_DT_CAT_CARD_2_x1._SY116_CB595261253_.jpg", alt: "Dresses" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AMAZON_FASHION/2023/LuxuryStores/Spring-23/GW/Quad_Cards/Spring/LSS23_SPRING_DT_CAT_CARD_3_x1._SY116_CB595261253_.jpg", alt: "Knits" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AMAZON_FASHION/2023/LuxuryStores/Spring-23/GW/Quad_Cards/Spring/LSS23_SPRING_DT_CAT_CARD_1_x1._SY116_CB595261253_.jpg", alt: "Jackets" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/AMAZON_FASHION/2023/LuxuryStores/Spring-23/GW/Quad_Cards/Spring/LSS23_SPRING_DT_CAT_CARD_4_x1._SY116_CB595261253_.jpg", alt: "Jewelry" }
        ],
        footer: "Explore more"
    },
    {
        title: "Easy updates for elevated spaces",
        link: "/spaces",
        images: [
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/img18/home/2023/Q2/Homepage/2023Q2_GW_EE_LaundryLuxe_D_Quad_186x116._SY116_CB594237035_.jpg", alt: "Baskets & hampers" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/img18/home/2023/Q2/Homepage/2023Q2_GW_EE_Kitchen_D_Quad_186x116._SY116_CB594237035_.jpg", alt: "Hardware" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/img18/home/2023/Q2/Homepage/2023Q2_GW_EE_AccentFurniture_D_Quad_186x116._SY116_CB594237035_.jpg", alt: "Accent furniture" },
            { src: "https://images-na.ssl-images-amazon.com/images/G/01/img18/home/2023/Q2/Homepage/2023Q2_GW_EE_Hallway_D_Quad_186x116._SY116_CB594237035_.jpg", alt: "Wallpaper & paint" }
        ],
        footer: "Shop home products"
    }
];

const GridBoxes = () => {
    return (
        <div className=" card-title mx-auto h-96 px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {boxes.map((box, idx) => (
                <div
                    key={idx}
                    className="bg-white shadow-md rounded-lg p-4 flex flex-col h-[450px]"
                >
                    {/* Title */}
                    <h2 className="grid-title mb-1.5">{box.title}</h2>

                    {/* Images grid */}
                    <div
                        className={`grid ${
                            box.images.length === 1 ? "grid-cols-1" : "grid-cols-2"
                        } gap-2 flex-1`}
                    >
                        {box.images.map((img, i) => (
                            <Link key={i} to={box.link}>
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className={box.images.length === 1 ? "single-image" : "small-image"}
                                />
                            </Link>
                        ))}
                    </div>


                    {/* Footer link */}
                    <a
                        href={box.link}
                        className="text-blue-600 text-sm mt-3 hover:underline"
                    >
                        {box.footer}
                    </a>
                </div>
            ))}
        </div>
    );
};

export default GridBoxes;