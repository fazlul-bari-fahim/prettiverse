
import { useState } from "react";
import logo from "../Assets/logo.jpg"
import {
    FaSearch,
    FaUser,
    FaHeart,
    FaShoppingCart,
    FaPhoneAlt,
    FaEnvelope,
    FaBars,
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaTiktok,
    FaWhatsapp,
    FaChevronDown,
    FaTimes
} from "react-icons/fa";

const Navbar = () => {

    const [categoryOpen, setCategoryOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState("Skincare");

    // Main Navigation
    const categories = [
        { name: "Skincare", link: "/shop?category=skincare" },
        { name: "Cosmetics", link: "/shop?category=cosmetics" },
        { name: "Hair Care", link: "/shop?category=hair-care" },
        { name: "Body Care", link: "/shop?category=body-care" },
        { name: "Fragrance", link: "/shop?category=fragrance" },
        { name: "New Arrivals", link: "/new-arrivals" },
        { name: "Best Sellers", link: "/best-sellers" },
        { name: "Offers", link: "/offers", offer: true }
    ];

    // Mega Menu Categories & Subcategories
    const megaCategories = [
        {
            name: "Skincare",
            link: "/shop?category=skincare",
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
            name: "Cosmetics",
            link: "/shop?category=cosmetics",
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
            name: "Hair Care",
            link: "/shop?category=hair-care",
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
            name: "Body Care",
            link: "/shop?category=body-care",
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
            name: "Fragrance",
            link: "/shop?category=fragrance",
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

    const activeData = megaCategories.find(
        (item) => item.name === activeCategory
    ) || megaCategories[0];

    // Social Media Links
    const socialLinks = [
        { Icon: FaFacebookF, link: "#", label: "Facebook" },
        { Icon: FaInstagram, link: "#", label: "Instagram" },
        { Icon: FaYoutube, link: "#", label: "YouTube" },
        { Icon: FaTiktok, link: "#", label: "TikTok" },
        { Icon: FaWhatsapp, link: "#", label: "WhatsApp" }
    ];

    return (
        <header className="w-full bg-[#000000] text-[#F5F5F5] relative z-40">

            {/* ================= TOP PURPLE BAR ================= */}

            <div className="bg-[#D4AF37] text-black px-4 md:px-10 py-2 flex justify-between items-center text-xs md:text-sm">

                <div className="flex items-center gap-3 md:gap-5">

                    <a
                        href="tel:+8801XXXXXXXXX"
                        className="flex items-center gap-2 hover:text-black transition"
                    >
                        <FaPhoneAlt className="text-black" />
                        Call: +880 1XXXXXXXXX
                    </a>

                    <a
                        href="mailto:info@prettiverse.com"
                        className="hidden sm:flex items-center gap-2 hover:text-black transition"
                    >
                        <FaEnvelope />
                        info@prettiverse.com
                    </a>

                </div>

                <div className="hidden md:flex items-center gap-5">

                    <a href="/track-order" className="hover:text-black transition">
                        Track your order
                    </a>

                    <span className="border-l border-black/30 h-4"></span>

                    <a href="/store-location" className="hover:text-black transition">
                        Store location
                    </a>

                    <span className="border-l border-black/30 h-4"></span>

                    <a href="/contact" className="hover:text-black transition">
                        Contact
                    </a>

                </div>

            </div>


            {/* ================= MAIN HEADER ================= */}

            <div className="px-4 md:px-10 py-4 flex items-center justify-between gap-4 border-b border-[#D4AF37]/20">

                {/* Logo */}

                <a
                    href="/"
                    className="shrink-0 text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight"
                >
                <img className="h-16 md:h-20 w-auto object-contain" src={logo}/>
                    
                </a>


                {/* Desktop Navigation */}

                <nav className="hidden xl:flex flex-1 items-center justify-center gap-3 2xl:gap-5">

                    {categories.map((category) => (

                        <a
                            key={category.name}
                            href={category.link}
                            className={`text-[11px] 2xl:text-xs font-semibold whitespace-nowrap transition relative group
                                ${category.offer
                                    ? "text-[#D4AF37]"
                                    : "text-[#E8E2D0] hover:text-[#F0D675]"
                                }`}
                        >

                            {category.name}

                            <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4AF37] group-hover:w-full transition-all duration-300"></span>

                        </a>

                    ))}

                </nav>


                {/* Header Actions */}

                <div className="flex items-center gap-3 md:gap-5 shrink-0">

                    {/* Save Button */}

                    <a
                        href="/wishlist"
                        className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#F0D675] text-black px-3 md:px-4 py-2.5 rounded-md transition"
                    >

                        <FaHeart className="text-lg" />

                        <span className="hidden sm:block text-sm font-semibold">
                            Save
                        </span>

                        <span className="text-xs bg-black/10 rounded-full px-1.5">
                            0
                        </span>

                    </a>


                    {/* Cart */}

                    <a
                        href="/cart"
                        className="flex items-center gap-2 text-[#E8E2D0] hover:text-[#F0D675] transition"
                    >

                        <div className="relative">

                            <FaShoppingCart className="text-xl md:text-2xl" />

                            <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                                0
                            </span>

                        </div>

                        <div className="hidden lg:block whitespace-nowrap">

                            <p className="text-sm font-semibold">My Cart</p>

                            <p className="text-xs text-[#A99B70]">0 Items</p>

                        </div>

                    </a>


                    {/* Account */}

                    <a

                        href="/my-account"
                        className="flex items-center gap-2 text-gray-700 hover:text-[#641B68] transition"
                  >

                        <FaUser className="text-xl" />

                        <span className="hidden lg:block text-sm font-semibold whitespace-nowrap">
                            My Account
                        </span>

                    </a>

                </div>

            </div>


            {/* ================= MOBILE CATEGORY NAVIGATION ================= */}

            <div className="xl:hidden flex items-center gap-6 overflow-x-auto whitespace-nowrap px-5 py-3 border-b border-[#D4AF37]/20">

                {categories.map((category) => (

                    <a
                        key={category.name}
                        href={category.link}
                        className={`text-xs font-semibold hover:text-[#F0D675] transition
                            ${category.offer ? "text-[#D4AF37]" : "text-[#E8E2D0]"}`}
                    >
                        {category.name}
                    </a>

                ))}

            </div>


            {/* ================= BROWSE & SEARCH ROW ================= */}

            <div className="px-4 md:px-10 py-3 flex items-center gap-3 md:gap-4 border-b border-[#D4AF37]/20">

                {/* Browse Categories Button */}

                <button
                    onClick={() => setCategoryOpen(!categoryOpen)}
                    aria-expanded={categoryOpen}
                    className="bg-[#D4AF37] hover:bg-[#F0D675] text-black px-3 md:px-5 py-3.5 rounded-lg flex items-center gap-2 md:gap-3 font-semibold text-xs md:text-sm transition min-w-[145px] md:min-w-[250px]"
                >

                    {categoryOpen ? <FaTimes /> : <FaBars />}

                    <span>
                        <span className="hidden sm:inline">BROWSE CATEGORIES</span>
                        <span className="sm:hidden">CATEGORIES</span>
                    </span>

                    <FaChevronDown
                        className={`ml-auto text-xs transition-transform ${categoryOpen ? "rotate-180" : ""}`}
                    />

                </button>


                {/* Search Form */}

                <form
                    action="/shop"
                    method="get"
                    className="flex-1 relative min-w-0"
                >

                    <FaSearch className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 text-[#A99B70]" />

                    <input
                        type="search"
                        name="search"
                        placeholder="Search for skincare, cosmetics, brands..."
                        className="w-full bg-[#141414] border border-[#D4AF37]/30 rounded-full py-3 pl-10 md:pl-12 pr-4 md:pr-5 outline-none focus:border-[#D4AF37] focus:bg-[#111111] text-xs md:text-sm transition"
                    />

                </form>


                {/* Social Icons */}

                <div className="hidden lg:flex items-center gap-2 shrink-0">

                    {socialLinks.map(({ Icon, link, label }) => (

                        <a
                            key={label}
                            href={link}
                            aria-label={label}
                            className="w-10 h-10 border border-[#D4AF37]/30 rounded-lg flex items-center justify-center text-[#D4AF37] hover:bg-[#F0D675] hover:text-black hover:border-[#D4AF37] transition"
                        >
                            <Icon />
                        </a>

                    ))}

                </div>

            </div>


            {/* ================= MEGA MENU ================= */}

            {categoryOpen && (

                <div
                    className="absolute top-full left-0 w-full px-3 md:px-10 pt-1 z-50"
                    onMouseLeave={() => setCategoryOpen(false)}
                >

                    <div className="bg-[#080808] border border-[#D4AF37]/30 shadow-2xl rounded-b-xl overflow-hidden">

                        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[380px]">

                            {/* LEFT SIDE - MAIN CATEGORIES */}

                            <div className="md:col-span-3 lg:col-span-3 bg-[#141414] border-r border-[#D4AF37]/20 p-4 md:p-5">

                                <h3 className="text-sm font-bold text-[#F5D76E] uppercase tracking-wide mb-4">
                                    Shop By Category
                                </h3>

                                <div className="space-y-1">

                                    {megaCategories.map((category) => (

                                        <button
                                            key={category.name}
                                            onMouseEnter={() => setActiveCategory(category.name)}
                                            onClick={() => setActiveCategory(category.name)}
                                            className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-md text-sm font-medium transition
                                                ${activeCategory === category.name
                                                    ? "bg-[#D4AF37] text-black shadow-sm"
                                                    : "text-[#E8E2D0] hover:bg-[#2A2412] hover:text-[#F0D675]"
                                                }`}
                                        >

                                            {category.name}

                                            <FaChevronDown className="-rotate-90 text-[10px]" />

                                        </button>

                                    ))}

                                </div>


                                {/* Other Links */}

                                <div className="border-t border-[#D4AF37]/30 mt-4 pt-4 space-y-3">

                                    <a
                                        href="/new-arrivals"
                                        className="block text-sm font-medium text-[#E8E2D0] hover:text-[#F0D675]"
                                    >
                                        New Arrivals
                                    </a>

                                    <a
                                        href="/best-sellers"
                                        className="block text-sm font-medium text-[#E8E2D0] hover:text-[#F0D675]"
                                    >
                                        Best Sellers
                                    </a>

                                    <a
                                        href="/offers"
                                        className="block text-sm font-semibold text-[#D4AF37] hover:text-[#F0D675]"
                                    >
                                        Special Offers
                                    </a>

                                </div>

                            </div>


                            {/* MIDDLE SIDE - SUBCATEGORIES */}

                            <div className="md:col-span-5 lg:col-span-6 p-5 md:p-7">

                                <div className="flex items-center justify-between mb-6">

                                    <div>

                                        <p className="text-xs text-[#A99B70] uppercase tracking-widest mb-1">
                                            Explore Category
                                        </p>

                                        <h3 className="text-xl font-bold text-[#F0D675]">
                                            {activeData.name}
                                        </h3>

                                    </div>

                                    <a
                                        href={activeData.link}
                                        onClick={() => setCategoryOpen(false)}
                                        className="text-xs font-semibold text-[#D4AF37] hover:underline"
                                    >
                                        View All
                                    </a>

                                </div>


                                {/* Subcategory Grid */}

                                <div className="grid grid-cols-2 gap-x-5 gap-y-4">

                                    {activeData.subcategories.map((item, index) => (

                                        <a
                                            key={index}
                                            href={`/shop?category=${encodeURIComponent(activeData.name)}&subcategory=${encodeURIComponent(item)}`}
                                            onClick={() => setCategoryOpen(false)}
                                            className="flex items-center gap-2 text-sm text-[#C8B878] hover:text-[#F0D675] hover:translate-x-1 transition"
                                        >

                                            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>

                                            {item}

                                        </a>

                                    ))}

                                </div>


                                <div className="mt-8 pt-5 border-t border-[#D4AF37]/20">

                                    <a
                                        href={activeData.link}
                                        onClick={() => setCategoryOpen(false)}
                                        className="inline-flex items-center gap-2 text-sm font-bold text-[#D4AF37] hover:gap-3 transition-all"
                                    >
                                        Explore All {activeData.name}
                                        <span>→</span>
                                    </a>

                                </div>

                            </div>
                        </div>
                    </div>

                </div>

            )}

        </header>
    );
};

export default Navbar;
