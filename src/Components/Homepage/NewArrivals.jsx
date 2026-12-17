import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaStar,
  FaHeart,
  FaShoppingBag,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa";
import { BsStars } from "react-icons/bs";

const NewArrivals = () => {
  const [liked, setLiked] = useState({});
  const [added, setAdded] = useState({});

  const products = [
    {
      id: 1,
      name: "Hydrating Face Serum",
      category: "Skincare",
      price: 1250,
      oldPrice: 1500,
      reviews: 124,
      discount: 17,
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    },
    {
      id: 2,
      name: "Luxury Lipstick Collection",
      category: "Cosmetics",
      price: 850,
      oldPrice: 1100,
      reviews: 98,
      discount: 23,
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
    },
    {
      id: 3,
      name: "Daily Moisturizing Cream",
      category: "Skincare",
      price: 990,
      oldPrice: 1200,
      reviews: 86,
      discount: 18,
      image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600",
    },
    {
      id: 4,
      name: "Premium Makeup Palette",
      category: "Cosmetics",
      price: 1450,
      oldPrice: 1800,
      reviews: 112,
      discount: 19,
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600",
    },
    {
      id: 5,
      name: "Vitamin C Brightening Serum",
      category: "Skincare",
      price: 1150,
      oldPrice: 1400,
      reviews: 76,
      discount: 18,
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600",
    },
    {
      id: 6,
      name: "Matte Finish Foundation",
      category: "Cosmetics",
      price: 1350,
      oldPrice: 1600,
      reviews: 145,
      discount: 16,
      image: "https://images.unsplash.com/photo-1631214540242-7d5c9e9c4e9c?w=600",
    },
    {
      id: 7,
      name: "Rose Glow Face Cream",
      category: "Skincare",
      price: 780,
      oldPrice: 950,
      reviews: 67,
      discount: 18,
      image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600",
    },
    {
      id: 8,
      name: "Professional Makeup Brush Set",
      category: "Cosmetics",
      price: 1250,
      oldPrice: 1500,
      reviews: 92,
      discount: 17,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
    },
    {
      id: 9,
      name: "Gentle Facial Cleanser",
      category: "Skincare",
      price: 650,
      oldPrice: 800,
      reviews: 58,
      discount: 19,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600",
    },
    {
      id: 10,
      name: "Glossy Liquid Lip Color",
      category: "Cosmetics",
      price: 550,
      oldPrice: 700,
      reviews: 105,
      discount: 21,
      image: "https://images.unsplash.com/photo-1586495778636-8d7f8f1e6d1a?w=600",
    },
    {
      id: 11,
      name: "Skin Repair Night Cream",
      category: "Skincare",
      price: 1050,
      oldPrice: 1300,
      reviews: 81,
      discount: 19,
      image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600",
    },
    {
      id: 12,
      name: "Elegant Blush Collection",
      category: "Cosmetics",
      price: 950,
      oldPrice: 1150,
      reviews: 73,
      discount: 17,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    },
  ];

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = (id) => {
    setAdded((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAdded((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  return (
    <section className="relative w-full bg-[#F5F0DF] py-14 md:py-18 lg:py-22 overflow-hidden">
      <style>{`
        @keyframes fadeUpArrival {
          0% { opacity: 0; transform: translateY(22px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-arrival {
          animation: fadeUpArrival 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Soft Ambient Gold Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[660px] h-[260px] bg-[#D4AF37]/15 blur-[130px] rounded-full" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14 animate-fade-arrival">
          <div className="inline-flex items-center gap-2 bg-[#17130B] text-[#D4AF37] px-5 py-2 rounded-full mb-4 shadow-md border border-[#393323]">
            <BsStars className="animate-pulse" />
            <span className="text-[10px] sm:text-xs font-bold tracking-[2.5px] uppercase">
              Freshly Added Products
            </span>
            <BsStars className="animate-pulse" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#17130B] tracking-tight">
            New <span className="text-[#927323]">Arrivals</span>
          </h2>

          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-12 h-[1px] bg-[#927323]" />
            <BsStars className="text-[#927323] text-xl animate-pulse" />
            <span className="w-12 h-[1px] bg-[#927323]" />
          </div>

          <p className="text-sm sm:text-base text-[#756C57] mt-4 max-w-xl mx-auto leading-relaxed">
            Discover our latest beauty essentials and explore the newest
            additions to your beauty collection.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              style={{ animationDelay: `${index * 60}ms` }}
              className="animate-fade-arrival group relative bg-[#17130B] border border-[#393323] rounded-xl overflow-hidden hover:border-[#D4AF37] hover:shadow-[0_16px_40px_rgba(23,19,11,0.28)] hover:-translate-y-1.5 transition-all duration-500"
            >
              {/* Gold Shimmer Sweep on Hover */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent z-20" />

              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#EDE8DC]">
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                </Link>

                {/* Subtle Bottom Dark Fade */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17130B]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* NEW Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#17130B]/95 backdrop-blur-sm text-[#D4AF37] px-3 py-1.5 rounded-md shadow-md border border-[#393323]">
                  <BsStars className="text-xs" />
                  <span className="text-[9px] sm:text-[10px] font-bold tracking-wider">
                    NEW
                  </span>
                </div>

                {/* Discount */}
                <div className="absolute top-3 right-3 bg-[#D4AF37] text-[#17130B] px-2.5 py-1.5 rounded-md text-[10px] sm:text-xs font-bold shadow-sm">
                  -{product.discount}%
                </div>

                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => toggleLike(product.id)}
                  aria-label="Add to wishlist"
                  className="absolute bottom-3 right-3 w-9 h-9 sm:w-10 sm:h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-[#D4AF37] hover:scale-110 active:scale-90 transition-all duration-300 cursor-pointer z-10"
                >
                  <FaHeart
                    size={14}
                    className={`transition-colors duration-300 ${
                      liked[product.id]
                        ? "text-red-500 scale-110"
                        : "text-[#17130B]"
                    }`}
                  />
                </button>

                {/* Sparkle Sign */}
                <div className="absolute bottom-3 left-3 w-8 h-8 rounded-full bg-[#D4AF37] text-[#17130B] flex items-center justify-center shadow-md group-hover:rotate-12 transition-transform duration-500">
                  <BsStars size={15} />
                </div>
              </div>

              {/* Product Details */}
              <div className="p-3.5 sm:p-4">
                <p className="text-[10px] sm:text-xs text-[#D4AF37] uppercase tracking-wider font-semibold mb-1.5">
                  {product.category}
                </p>

                <Link to={`/product/${product.id}`}>
                  <h3 className="text-sm sm:text-base font-semibold text-white line-clamp-2 min-h-[40px] group-hover:text-[#D4AF37] transition-colors duration-300">
                    {product.name}
                  </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="flex items-center gap-0.5 text-[#D4AF37]">
                    {[...Array(5)].map((_, idx) => (
                      <FaStar key={idx} size={11} />
                    ))}
                  </div>
                  <span className="text-[10px] sm:text-xs text-[#C7C0AD]">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <span className="text-base sm:text-lg font-bold text-white">
                    ৳{product.price.toLocaleString("en-BD")}
                  </span>
                  <span className="text-xs sm:text-sm text-[#A9A294] line-through">
                    ৳{product.oldPrice.toLocaleString("en-BD")}
                  </span>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(product.id)}
                  className={`w-full mt-4 flex items-center justify-center gap-2 py-2.5 px-2 rounded-lg text-[10px] sm:text-xs font-bold tracking-wider transition-all duration-300 active:scale-95 cursor-pointer ${
                    added[product.id]
                      ? "bg-white text-[#17130B] shadow-[0_0_16px_rgba(255,255,255,0.35)]"
                      : "bg-[#D4AF37] text-[#17130B] hover:bg-white"
                  }`}
                >
                  {added[product.id] ? (
                    <>
                      <FaCheck size={12} />
                      ADDED
                    </>
                  ) : (
                    <>
                      <FaShoppingBag size={12} />
                      ADD TO CART
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="flex justify-center mt-12 md:mt-14">
          <Link
            to="/shop?sort=newest"
            className="group inline-flex items-center justify-center gap-3 bg-[#17130B] text-[#D4AF37] px-8 sm:px-10 py-3.5 rounded-lg text-xs sm:text-sm font-bold tracking-wider border border-[#17130B] hover:bg-[#D4AF37] hover:text-[#17130B] hover:border-[#D4AF37] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-[0_10px_25px_rgba(23,19,11,0.16)]"
          >
            EXPLORE NEW ARRIVALS
            <FaArrowRight
              size={13}
              className="group-hover:translate-x-1.5 transition-transform duration-300"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;