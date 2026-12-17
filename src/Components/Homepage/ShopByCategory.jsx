
import { useState } from "react";
import {
    FaSpa,
    FaPalette,
    FaLeaf,
    FaBath,
    FaSprayCan,
    FaChevronRight,
    FaArrowRight,
    FaLayerGroup
} from "react-icons/fa";

const ShopByCategory = () => {

    const [activeCategory, setActiveCategory] = useState(null);

    const categories = [
        {
            id: 1,
            name: "Skincare",
            icon: FaSpa,
            description: "Discover your perfect skincare routine.",
            subcategories: [
                "Cleanser",
                "Toner",
                "Face Serum",
                "Eye Cream",
                "Day Cream",
                "Face Wash",
                "Face Mask",
                "Moisturizer",
                "Sunscreen",
                "Lip Care",
                "Exfoliator",
                "Night Cream"
            ]
        },
        {
            id: 2,
            name: "Cosmetics",
            icon: FaPalette,
            description: "Enhance your beauty with premium makeup.",
            subcategories: [
                "Foundation",
                "Concealer",
                "Primer",
                "Blush",
                "Highlighter",
                "Lipstick",
                "Lip Gloss",
                "Mascara",
                "Eyeliner",
                "Eyeshadow",
                "Makeup Powder",
                "Makeup Tools"
            ]
        },
        {
            id: 3,
            name: "Hair Care",
            icon: FaLeaf,
            description: "Everything your hair needs to shine.",
            subcategories: [
                "Shampoo",
                "Conditioner",
                "Hair Oil",
                "Hair Serum",
                "Hair Mask",
                "Hair Treatment",
                "Hair Spray",
                "Hair Styling"
            ]
        },
        {
            id: 4,
            name: "Body Care",
            icon: FaBath,
            description: "Pamper yourself with luxurious body care.",
            subcategories: [
                "Body Wash",
                "Body Lotion",
                "Body Scrub",
                "Hand Cream",
                "Foot Cream",
                "Body Butter",
                "Body Oil",
                "Deodorant"
            ]
        },
        {
            id: 5,
            name: "Fragrance",
            icon: FaSprayCan,
            description: "Find your signature fragrance.",
            subcategories: [
                "Perfume",
                "Body Mist",
                "Eau De Parfum",
                "Eau De Toilette",
                "Deodorant",
                "Unisex Fragrance"
            ]
        }
    ];

    const slugify = (text) =>
        text.toLowerCase().trim().replace(/\s+/g, "-");

    const handleCategoryClick = (category) => {
        setActiveCategory(
            activeCategory?.id === category.id ? null : category
        );
    };

    return (
        <section className="bg-[#080808] text-[#F5F5F5] py-14 md:py-20 px-4 md:px-8 lg:px-12">

            <div className="max-w-7xl mx-auto">

                {/* SECTION HEADER */}

                <div className="text-center mb-10 md:mb-14">

                    <div className="inline-flex items-center gap-2 border border-[#D4AF37]/40 px-4 py-2 rounded-full mb-4">
                        <FaLayerGroup className="text-[#D4AF37]" />
                        <span className="text-[#D4AF37] text-xs font-semibold tracking-widest uppercase">
                            Explore Our Collection
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        Shop By <span className="text-[#D4AF37]">Category</span>
                    </h2>

                    <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                        Explore our exclusive collection of premium beauty,
                        skincare, cosmetics and personal care products.
                        Find everything you need in one place.
                    </p>

                    <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-6 rounded-full" />

                </div>


                {/* PARENT CATEGORIES */}

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">

                    {categories.map((category) => {

                        const Icon = category.icon;

                        const isActive = activeCategory?.id === category.id;

                        return (
                            <button
                                key={category.id}
                                onClick={() => handleCategoryClick(category)}
                                aria-expanded={isActive}
                                className={`group relative text-left p-5 md:p-6 rounded-xl border transition-all duration-300 overflow-hidden
                                ${
                                    isActive
                                        ? "bg-[#D4AF37] border-[#D4AF37] shadow-lg shadow-[#D4AF37]/10"
                                        : "bg-[#111111] border-[#D4AF37]/20 hover:border-[#D4AF37] hover:-translate-y-1"
                                }`}
                            >

                                {/* Decorative Background */}

                                <div className={`absolute -right-5 -top-5 w-24 h-24 rounded-full blur-2xl transition-all
                                    ${isActive
                                        ? "bg-black/10"
                                        : "bg-[#D4AF37]/5 group-hover:bg-[#D4AF37]/15"
                                    }`}
                                />

                                {/* Icon */}

                                <div className={`relative w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-5 transition-all
                                    ${isActive
                                        ? "bg-black text-[#D4AF37]"
                                        : "bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black"
                                    }`}
                                >
                                    <Icon className="text-2xl md:text-3xl" />
                                </div>

                                {/* Category Info */}

                                <div className="relative">

                                    <h3 className={`text-sm md:text-base font-bold mb-2
                                        ${isActive ? "text-black" : "text-[#F5F5F5]"}`}
                                    >
                                        {category.name}
                                    </h3>

                                    <p className={`text-xs leading-relaxed min-h-[36px]
                                        ${isActive ? "text-black/70" : "text-gray-400"}`}
                                    >
                                        {category.description}
                                    </p>

                                    <div className={`flex items-center justify-between mt-5 pt-3 border-t
                                        ${isActive ? "border-black/20" : "border-[#D4AF37]/20"}`}
                                    >

                                        <span className={`text-[11px] font-semibold
                                            ${isActive ? "text-black" : "text-[#D4AF37]"}`}
                                        >
                                            {category.subcategories.length} Subcategories
                                        </span>

                                        <FaChevronRight
                                            className={`text-xs transition-transform
                                                ${isActive
                                                    ? "text-black rotate-90"
                                                    : "text-[#D4AF37] group-hover:translate-x-1"
                                                }`}
                                        />

                                    </div>

                                </div>

                            </button>
                        );
                    })}

                </div>


                {/* CHILD CATEGORIES */}

                {activeCategory && (

                    <div className="mt-8 md:mt-10 bg-[#111111] border border-[#D4AF37]/30 rounded-2xl p-5 md:p-8 animate-[fadeIn_0.3s_ease-in-out]">

                        {/* Child Header */}

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                            <div>

                                <p className="text-[#D4AF37] text-xs uppercase tracking-widest mb-2">
                                    Explore Subcategories
                                </p>

                                <h3 className="text-2xl md:text-3xl font-bold">
                                    {activeCategory.name}
                                </h3>

                                <p className="text-gray-400 text-xs md:text-sm mt-2">
                                    Choose a category to explore our products.
                                </p>

                            </div>

                            <a
                                href={`/shop?category=${slugify(activeCategory.name)}`}
                                className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-black px-5 py-3 rounded-lg text-sm font-bold hover:bg-[#F0D675] transition"
                            >
                                View All Products
                                <FaArrowRight />
                            </a>

                        </div>


                        {/* Subcategory Grid */}

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">

                            {activeCategory.subcategories.map((subcategory, index) => (

                                <a
                                    key={index}
                                    href={`/shop?category=${slugify(activeCategory.name)}&subcategory=${slugify(subcategory)}`}
                                    className="group flex items-center justify-between gap-2 bg-[#080808] border border-[#D4AF37]/15 rounded-lg px-4 py-4 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-300"
                                >

                                    <span className="text-xs md:text-sm text-gray-300 group-hover:text-[#D4AF37] transition">
                                        {subcategory}
                                    </span>

                                    <FaChevronRight className="text-[10px] text-[#D4AF37] group-hover:translate-x-1 transition-transform shrink-0" />

                                </a>

                            ))}

                        </div>

                        {/* Bottom Link */}

                        <div className="mt-7 pt-5 border-t border-[#D4AF37]/20 flex justify-between items-center">

                            <span className="text-xs text-gray-500">
                                Showing {activeCategory.subcategories.length} subcategories
                            </span>

                            <button
                                onClick={() => setActiveCategory(null)}
                                className="text-xs text-[#D4AF37] hover:text-[#F0D675] font-semibold"
                            >
                                Close Category ✕
                            </button>

                        </div>

                    </div>
                )}

                {/* BOTTOM TEXT */}

                {!activeCategory && (
                    <p className="text-center text-gray-500 text-xs md:text-sm mt-8">
                        Select any category above to explore its subcategories.
                    </p>
                )}

            </div>

        </section>
    );
};

export default ShopByCategory;
