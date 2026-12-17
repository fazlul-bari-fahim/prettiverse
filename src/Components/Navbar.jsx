
import { useState } from "react";
import logo from "../Assets/logo.jpg";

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
    FaTimes,
    FaHome,
    FaStore,
    FaAddressBook
} from "react-icons/fa";

const Navbar = () => {
    const [categoryOpen, setCategoryOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState("Skincare");

    // Main Categories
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

    // Main Pages
    const pages = [
        { name: "Home", link: "/", icon: FaHome },
        { name: "Shop", link: "/shop", icon: FaStore },
        { name: "New Arrivals", link: "/new-arrivals" },
        { name: "Best Sellers", link: "/best-sellers" },
        { name: "Offers", link: "/offers" },
        { name: "About Us", link: "/about-us" },
        { name: "Contact", link: "/contact", icon: FaAddressBook },
        { name: "Policies", link: "/policies" }
    ];

    // Mega Menu
    const megaCategories = [
        {
            name: "Skincare",
            link: "/shop?category=skincare",
            subcategories: [
                "Cleanser", "Toner", "Face Serum", "Eye Cream",
                "Day Cream", "Face Wash", "Face Mask", "Moisturizer",
                "Sunscreen", "Lip Care", "Exfoliator", "Night Cream"
            ]
        },
        {
            name: "Cosmetics",
            link: "/shop?category=cosmetics",
            subcategories: [
                "Foundation", "Concealer", "Primer", "Blush",
                "Highlighter", "Lipstick", "Lip Gloss", "Mascara",
                "Eyeliner", "Eyeshadow", "Makeup Powder", "Makeup Tools"
            ]
        },
        {
            name: "Hair Care",
            link: "/shop?category=hair-care",
            subcategories: [
                "Shampoo", "Conditioner", "Hair Oil", "Hair Serum",
                "Hair Mask", "Hair Treatment", "Hair Spray", "Hair Styling"
            ]
        },
        {
            name: "Body Care",
            link: "/shop?category=body-care",
            subcategories: [
                "Body Wash", "Body Lotion", "Body Scrub", "Hand Cream",
                "Foot Cream", "Body Butter", "Body Oil", "Deodorant"
            ]
        },
        {
            name: "Fragrance",
            link: "/shop?category=fragrance",
            subcategories: [
                "Perfume", "Body Mist", "Eau De Parfum",
                "Eau De Toilette", "Deodorant", "Unisex Fragrance"
            ]
        }
    ];

    const activeData =
        megaCategories.find(item => item.name === activeCategory) ||
        megaCategories[0];

    const closeMenus = () => {
        setMobileMenuOpen(false);
        setCategoryOpen(false);
    };

    return (
        <header className="w-full bg-black text-[#F5F5F5] relative z-50">

            {/* TOP BAR */}
            <div className="bg-[#D4AF37] text-black px-4 md:px-8 lg:px-10 py-2 flex justify-between items-center text-xs md:text-sm">

                <div className="flex items-center gap-3 md:gap-5">
                    <a href="tel:+8801797129860"
                        className="flex items-center gap-2">
                        <FaPhoneAlt />
                        <span>+880179 7129-860</span>
                    </a>

                    <a href="mailto:info@prettiverse.com"
                        className="hidden sm:flex items-center gap-2">
                        <FaEnvelope />
                        info@prettiverse.com
                    </a>
                </div>

                <div className="hidden md:flex items-center gap-5">
                    <a href="/track-order">Track your order</a>
                    <a href="/about-us">About Us</a>
                    <a href="/contact">Contact</a>
                </div>
            </div>

            {/* MAIN HEADER */}
            <div className="px-4 md:px-8 lg:px-10 py-3 md:py-4 flex items-center justify-between gap-3 border-b border-[#D4AF37]/20">

                {/* LOGO */}
                <a href="/" className="shrink-0">
                    <img
                        src={logo}
                        alt="Prettiverse"
                        className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto object-contain"
                    />
                </a>

                {/* DESKTOP NAVIGATION */}
                <nav className="hidden xl:flex flex-1 justify-center items-center gap-4 2xl:gap-6">
                    {categories.map(category => (
                        <a
                            key={category.name}
                            href={category.link}
                            className={`text-xs font-semibold whitespace-nowrap transition relative group ${
                                category.offer
                                    ? "text-[#D4AF37]"
                                    : "text-[#E8E2D0] hover:text-[#F0D675]"
                            }`}
                        >
                            {category.name}
                            <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4AF37] group-hover:w-full transition-all" />
                        </a>
                    ))}
                </nav>

                {/* HEADER ACTIONS */}
                <div className="flex items-center gap-3 md:gap-5 shrink-0">

                    <a href="/wishlist"
                        className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#F0D675] text-black px-3 py-2 rounded-md">
                        <FaHeart />
                        <span className="hidden sm:block text-sm font-semibold">Save</span>
                        <span className="text-xs">0</span>
                    </a>

                    <a href="/cart"
                        className="relative text-[#E8E2D0] hover:text-[#D4AF37]">
                        <FaShoppingCart className="text-xl md:text-2xl" />
                        <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                            0
                        </span>
                    </a>

                    <a href="/my-account"
                        className="hidden lg:flex items-center gap-2 text-[#E8E2D0] hover:text-[#D4AF37]">
                        <FaUser />
                        <span className="text-sm font-semibold">My Account</span>
                    </a>

                    {/* MOBILE / TABLET MENU BUTTON */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="xl:hidden text-[#D4AF37] text-2xl p-1"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* DESKTOP CATEGORY NAV */}
            <div className="hidden xl:flex px-10 py-3 items-center gap-4 border-b border-[#D4AF37]/20">

                <button
                    onClick={() => setCategoryOpen(!categoryOpen)}
                    className="bg-[#D4AF37] hover:bg-[#F0D675] text-black px-5 py-3 rounded-lg flex items-center gap-3 font-semibold text-sm min-w-[230px]"
                >
                    {categoryOpen ? <FaTimes /> : <FaBars />}
                    BROWSE CATEGORIES
                    <FaChevronDown className={`ml-auto transition-transform ${categoryOpen ? "rotate-180" : ""}`} />
                </button>

                <form action="/shop" method="get" className="flex-1 relative">
                    <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-[#A99B70]" />
                    <input
                        type="search"
                        name="search"
                        placeholder="Search for skincare, cosmetics, brands..."
                        className="w-full bg-[#141414] border border-[#D4AF37]/30 rounded-full py-3 pl-12 pr-5 outline-none focus:border-[#D4AF37] text-sm"
                    />
                </form>

                <nav className="flex items-center gap-4 2xl:gap-5">
                    {pages.map(page => (
                        <a
                            key={page.name}
                            href={page.link}
                            className="text-xs font-semibold whitespace-nowrap text-[#E8E2D0] hover:text-[#D4AF37] transition"
                        >
                            {page.name}
                        </a>
                    ))}
                </nav>
            </div>

            {/* TABLET / MOBILE SEARCH */}
            <div className="xl:hidden px-4 md:px-8 py-3 border-b border-[#D4AF37]/20 flex gap-3">

                <button
                    onClick={() => setCategoryOpen(!categoryOpen)}
                    className="shrink-0 bg-[#D4AF37] text-black px-4 py-3 rounded-lg flex items-center gap-2 text-xs font-bold"
                >
                    {categoryOpen ? <FaTimes /> : <FaBars />}
                    Categories
                </button>

                <form action="/shop" method="get" className="flex-1 relative min-w-0">
                    <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A99B70]" />
                    <input
                        type="search"
                        name="search"
                        placeholder="Search products..."
                        className="w-full bg-[#141414] border border-[#D4AF37]/30 rounded-full py-3 pl-9 pr-3 text-xs outline-none focus:border-[#D4AF37]"
                    />
                </form>
            </div>

            {/* MOBILE / TABLET NAVIGATION DRAWER */}
            {mobileMenuOpen && (
                <div className="xl:hidden absolute top-full left-0 w-full bg-[#080808] border-t border-[#D4AF37]/30 shadow-2xl z-50">

                    <div className="px-5 py-5">

                        <p className="text-[#D4AF37] text-xs font-bold tracking-widest mb-4">
                            MAIN MENU
                        </p>

                        <div className="grid grid-cols-2 gap-3">
                            {pages.map(page => (
                                <a
                                    key={page.name}
                                    href={page.link}
                                    onClick={closeMenus}
                                    className="flex items-center gap-3 p-3 rounded-lg bg-[#171717] border border-[#D4AF37]/10 text-[#E8E2D0] hover:bg-[#D4AF37] hover:text-black transition"
                                >
                                    {page.icon && <page.icon />}
                                    <span className="text-sm font-semibold">
                                        {page.name}
                                    </span>
                                </a>
                            ))}
                        </div>

                        <div className="border-t border-[#D4AF37]/20 mt-5 pt-5">
                            <p className="text-[#D4AF37] text-xs font-bold mb-3">
                                QUICK LINKS
                            </p>

                            <div className="flex flex-wrap gap-3 text-sm">
                                <a href="/track-order" onClick={closeMenus}>Track Order</a>
                                <a href="/wishlist" onClick={closeMenus}>Wishlist</a>
                                <a href="/my-account" onClick={closeMenus}>My Account</a>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* MOBILE BOTTOM NAVIGATION */}
            <div className="xl:hidden fixed bottom-0 left-0 w-full bg-[#080808] border-t border-[#D4AF37]/40 z-[60] grid grid-cols-3 py-2 shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">

                {[
                    { name: "Home", link: "/", icon: FaHome },
                    { name: "Shop", link: "/shop", icon: FaStore },
                    { name: "Contact", link: "/contact", icon: FaAddressBook }
                ].map(item => (
                    <a
                        key={item.name}
                        href={item.link}
                        className="flex flex-col items-center justify-center gap-1 text-[#D4AF37] hover:text-[#F0D675] transition"
                    >
                        <item.icon className="text-lg" />
                        <span className="text-[11px] font-semibold">
                            {item.name}
                        </span>
                    </a>
                ))}
            </div>

            {/* MEGA MENU */}
            {categoryOpen && (
                <div className="absolute top-full left-0 w-full px-3 md:px-8 pt-1 z-50">

                    <div className="bg-[#080808] border border-[#D4AF37]/30 shadow-2xl rounded-b-xl overflow-hidden">

                        <div className="grid grid-cols-1 md:grid-cols-12">

                            {/* LEFT CATEGORIES */}
                            <div className="md:col-span-4 bg-[#141414] p-4 border-b md:border-b-0 md:border-r border-[#D4AF37]/20">

                                <h3 className="text-sm font-bold text-[#F5D76E] mb-3">
                                    SHOP BY CATEGORY
                                </h3>

                                <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                                    {megaCategories.map(category => (
                                        <button
                                            key={category.name}
                                            onClick={() => setActiveCategory(category.name)}
                                            onMouseEnter={() => setActiveCategory(category.name)}
                                            className={`text-left px-3 py-3 rounded-md text-xs md:text-sm transition ${
                                                activeCategory === category.name
                                                    ? "bg-[#D4AF37] text-black"
                                                    : "text-[#E8E2D0] hover:bg-[#2A2412]"
                                            }`}
                                        >
                                            {category.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* SUBCATEGORIES */}
                            <div className="md:col-span-8 p-5">

                                <div className="flex justify-between items-center mb-5">
                                    <h3 className="text-lg font-bold text-[#F0D675]">
                                        {activeData.name}
                                    </h3>

                                    <a
                                        href={activeData.link}
                                        onClick={closeMenus}
                                        className="text-xs text-[#D4AF37]"
                                    >
                                        View All →
                                    </a>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {activeData.subcategories.map(item => (
                                        <a
                                            key={item}
                                            href={`/shop?category=${encodeURIComponent(activeData.name)}&subcategory=${encodeURIComponent(item)}`}
                                            onClick={closeMenus}
                                            className="text-xs md:text-sm text-[#C8B878] hover:text-[#F0D675] transition"
                                        >
                                            • {item}
                                        </a>
                                    ))}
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
