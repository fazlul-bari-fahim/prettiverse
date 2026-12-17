import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaTiktok,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaMobileAlt,
    FaWhatsapp
} from "react-icons/fa";

const Footer = () => {
    const categories = [
        "Skincare",
        "Cosmetics",
        "Hair Care",
        "Body Care",
        "Fragrance",
        "New Arrivals",
        "Best Sellers",
        "Offers",
        "Brands"
    ];

    const helpLinks = [
        "My Account",
        "Track Order",
        "About Us",
        "Contact Us",
        "Store Location",
        "All Brands",
        "Beauty Blog",
        "Privacy Policy",
        "Terms & Conditions",
        "Return Policy"
    ];

    return (
        <footer className="w-full bg-[#080808] text-white border-t border-[#D4AF37]/30">

            {/* Main Footer */}
            <div className="px-6 md:px-10 lg:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

                {/* Column 1 - About */}
                <div>
                    <h2 className="text-xl font-bold mb-4 tracking-wider text-[#D4AF37]">
                        PRETTIVERSE
                    </h2>

                    <p className="text-gray-400 text-sm leading-6 max-w-xs">
                        PRETTIVERSE brings you premium skincare,
                        cosmetics, hair care and beauty products.
                        Discover your beauty with us.
                    </p>

                    {/* Social Icons */}
                    <div className="flex items-center gap-3 mt-5">
                        <a
                            href="#"
                            aria-label="Facebook"
                            className="w-10 h-10 rounded-full border border-[#D4AF37]/40 bg-[#151515] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] hover:scale-110 transition"
                        >
                            <FaFacebookF />
                        </a>

                        <a
                            href="#"
                            aria-label="Instagram"
                            className="w-10 h-10 rounded-full border border-[#D4AF37]/40 bg-[#151515] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] hover:scale-110 transition"
                        >
                            <FaInstagram />
                        </a>

                        <a
                            href="#"
                            aria-label="YouTube"
                            className="w-10 h-10 rounded-full border border-[#D4AF37]/40 bg-[#151515] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] hover:scale-110 transition"
                        >
                            <FaYoutube />
                        </a>

                        <a
                            href="#"
                            aria-label="TikTok"
                            className="w-10 h-10 rounded-full border border-[#D4AF37]/40 bg-[#151515] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] hover:scale-110 transition"
                        >
                            <FaTiktok />
                        </a>
                    </div>

                    {/* Install App */}
                    <button
                        type="button"
                        className="mt-5 bg-[#D4AF37] text-black hover:bg-[#F0D675] px-5 py-3 rounded-full flex items-center gap-3 text-sm font-semibold transition"
                    >
                        <FaMobileAlt className="text-lg" />
                        Install App
                    </button>
                </div>

                {/* Column 2 - Categories */}
                <div>
                    <h3 className="text-lg font-bold mb-4 text-[#D4AF37]">
                        Categories
                    </h3>

                    <ul className="space-y-3">
                        {categories.map((category, index) => (
                            <li key={index}>
                                <a
                                    href="#"
                                    className="text-gray-400 text-sm hover:text-[#D4AF37] hover:pl-1 transition-all"
                                >
                                    {category}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 3 - Help */}
                <div>
                    <h3 className="text-lg font-bold mb-4 text-[#D4AF37]">
                        Help
                    </h3>

                    <ul className="space-y-3">
                        {helpLinks.map((link, index) => (
                            <li key={index}>
                                <a
                                    href="#"
                                    className="text-gray-400 text-sm hover:text-[#D4AF37] hover:pl-1 transition-all"
                                >
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 4 - Contact */}
                <div>
                    <h3 className="text-lg font-bold mb-4 text-[#D4AF37]">
                        Contact
                    </h3>

                    <div className="space-y-3 text-sm text-gray-400">
                        <p className="flex items-center gap-3">
                            <FaPhoneAlt className="text-[#D4AF37] shrink-0" />
                            +8801797 129-860
                        </p>

                        <p className="flex items-center gap-3">
                            <FaEnvelope className="text-[#D4AF37] shrink-0" />
                            info@prettiverse.com
                        </p>

                        <p className="flex items-start gap-3 leading-6">
                            <FaMapMarkerAlt className="text-[#D4AF37] mt-1 shrink-0" />
                            Your Business Address, Dhaka, Bangladesh
                        </p>

                        <span className="inline-block mt-2 bg-[#D4AF37]/10 border border-[#D4AF37]/40 px-3 py-1.5 rounded text-xs font-semibold text-[#F0D675]">
                            Cash on Delivery
                        </span>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-[#D4AF37]/20 py-5 px-5 text-center bg-black">
                <p className="text-gray-500 text-xs md:text-sm">
                    © 2026 <span className="text-[#D4AF37] font-semibold">PRETTIVERSE</span>. All rights reserved. · Web Development
                </p>
            </div>

            {/* WhatsApp Floating Button */}
            <a
                href="https://wa.me/8801797129860"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#D4AF37] hover:bg-[#F0D675] text-black flex items-center justify-center text-2xl shadow-lg shadow-[#D4AF37]/20 transition hover:scale-110 z-50"
            >
                <FaWhatsapp />
            </a>
        </footer>
    );
};

export default Footer;
