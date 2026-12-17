import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaStar,
  FaHeart,
  FaShoppingBag,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa";

const BestSeller = () => {
  const [liked, setLiked] = useState({});
  const [added, setAdded] = useState({});

  const products = [
    {
      id: 1,
      name: "Hydrating Face Moisturizer",
      category: "SKINCARE",
      price: 850,
      oldPrice: 1100,
      rating: 4.9,
      reviews: 120,
      discount: 23,
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    },
    {
      id: 2,
      name: "Vitamin C Brightening Serum",
      category: "SKINCARE",
      price: 1250,
      oldPrice: 1500,
      rating: 4.8,
      reviews: 98,
      discount: 17,
      image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600",
    },
    {
      id: 3,
      name: "Premium Rose Face Cream",
      category: "SKINCARE",
      price: 950,
      oldPrice: 1250,
      rating: 4.9,
      reviews: 85,
      discount: 24,
      image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600",
    },
    {
      id: 4,
      name: "Luxury Facial Cleanser",
      category: "SKINCARE",
      price: 650,
      oldPrice: 800,
      rating: 4.7,
      reviews: 76,
      discount: 19,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600",
    },
    {
      id: 5,
      name: "Glow Boosting Face Serum",
      category: "SKINCARE",
      price: 1150,
      oldPrice: 1400,
      rating: 4.8,
      reviews: 112,
      discount: 18,
      image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600",
    },
    {
      id: 6,
      name: "Daily Sunscreen SPF 50",
      category: "SKINCARE",
      price: 750,
      oldPrice: 950,
      rating: 4.9,
      reviews: 145,
      discount: 21,
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600",
    },
    {
      id: 7,
      name: "Matte Finish Liquid Lipstick",
      category: "COSMETICS",
      price: 550,
      oldPrice: 700,
      rating: 4.8,
      reviews: 90,
      discount: 21,
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
    },
    {
      id: 8,
      name: "Luxury Makeup Foundation",
      category: "COSMETICS",
      price: 1050,
      oldPrice: 1300,
      rating: 4.9,
      reviews: 105,
      discount: 19,
      image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=600",
    },
    {
      id: 9,
      name: "Premium Blush Palette",
      category: "COSMETICS",
      price: 850,
      oldPrice: 1050,
      rating: 4.7,
      reviews: 68,
      discount: 19,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    },
    {
      id: 10,
      name: "Elegant Makeup Collection",
      category: "COSMETICS",
      price: 1450,
      oldPrice: 1800,
      rating: 4.9,
      reviews: 132,
      discount: 19,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
    },
    {
      id: 11,
      name: "Premium Beauty Essentials",
      category: "COSMETICS",
      price: 950,
      oldPrice: 1200,
      rating: 4.8,
      reviews: 87,
      discount: 21,
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600",
    },
    {
      id: 12,
      name: "Luxury Lip Care Collection",
      category: "COSMETICS",
      price: 450,
      oldPrice: 600,
      rating: 4.8,
      reviews: 74,
      discount: 25,
      image: "https://images.unsplash.com/photo-1586495778637-5b7c8a7b5b8e?w=600",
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
    <section className="relative w-full bg-[#FAF9F6] py-14 md:py-18 lg:py-22 overflow-hidden">
      <style>{`
        @keyframes fadeUpBest {
          0% { opacity: 0; transform: translateY(22px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-best {
          animation: fadeUpBest 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Soft Ambient Gold Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[260px] bg-[#D4AF37]/10 blur-[120px] rounded-full" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="text-center mb-10 md:mb-14 animate-fade-best">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#F3EFE6] border border-[#E5DEC9] text-[#A78322] text-[10px] md:text-xs font-semibold tracking-[3px] uppercase mb-4 shadow-sm">
            Customer Favorites
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#17130B] font-semibold tracking-tight">
            Our Best <span className="text-[#A78322]">Sellers</span>
          </h2>

          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-12 h-[1px] bg-[#C9A43B]"></span>
            <span className="w-2.5 h-2.5 rotate-45 bg-[#C9A43B] animate-pulse"></span>
            <span className="w-12 h-[1px] bg-[#C9A43B]"></span>
          </div>

          <p className="text-gray-500 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Discover our most loved beauty essentials, carefully selected to
            bring out your natural glow.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              style={{ animationDelay: `${index * 60}ms` }}
              className="animate-fade-best group relative bg-white border border-[#EDE8DC] hover:border-[#C9A43B]/70 rounded-xl overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_16px_38px_rgba(23,19,11,0.09)] transition-all duration-500"
            >
              {/* Light Shimmer Sweep on Hover */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/40 to-transparent z-20" />

              {/* Product Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#F5F2EC]">
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                </Link>

                {/* Subtle Gradient Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17130B]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Best Seller Badge */}
                <span className="absolute top-3 left-3 bg-[#17130B]/95 backdrop-blur-sm text-[#D4AF37] text-[9px] sm:text-[10px] tracking-wider font-semibold px-2.5 py-1.5 rounded-md shadow-sm">
                  BEST SELLER
                </span>

                {/* Discount Badge */}
                <span className="absolute top-3 right-3 bg-[#C9A43B] text-[#17130B] text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">
                  -{product.discount}%
                </span>

                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => toggleLike(product.id)}
                  aria-label="Add to wishlist"
                  className="absolute bottom-3 right-3 w-9 h-9 bg-[#FAF9F6]/95 backdrop-blur-sm border border-[#E5DEC9] rounded-full flex items-center justify-center hover:border-[#C9A43B] hover:scale-110 active:scale-90 transition-all duration-300 shadow-sm cursor-pointer z-10"
                >
                  <FaHeart
                    size={14}
                    className={`transition-colors duration-300 ${
                      liked[product.id]
                        ? "text-[#C9A43B]"
                        : "text-gray-400 hover:text-[#C9A43B]"
                    }`}
                  />
                </button>
              </div>

              {/* Product Details */}
              <div className="p-3.5 sm:p-4.5">
                <p className="text-[9px] sm:text-[10px] tracking-[1.8px] text-[#A78322] font-semibold mb-1.5">
                  {product.category}
                </p>

                <Link to={`/product/${product.id}`}>
                  <h3 className="text-[12px] sm:text-sm font-semibold text-[#17130B] line-clamp-2 min-h-[36px] group-hover:text-[#A78322] transition-colors duration-300">
                    {product.name}
                  </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="flex items-center gap-0.5 text-[#C9A43B]">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} size={10} />
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center flex-wrap gap-2 mt-3">
                  <span className="text-sm sm:text-base font-bold text-[#17130B]">
                    ৳{product.price.toLocaleString("en-BD")}
                  </span>
                  <span className="text-[11px] text-gray-400 line-through">
                    ৳{product.oldPrice.toLocaleString("en-BD")}
                  </span>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(product.id)}
                  className={`w-full mt-4 py-2.5 flex items-center justify-center gap-2 border text-[10px] sm:text-xs font-bold tracking-wider rounded-lg transition-all duration-300 active:scale-95 cursor-pointer ${
                    added[product.id]
                      ? "bg-[#C9A43B] border-[#C9A43B] text-[#17130B] shadow-[0_6px_16px_rgba(201,164,59,0.28)]"
                      : "bg-transparent border-[#C9A43B] text-[#927323] hover:bg-[#C9A43B] hover:text-[#17130B]"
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

        {/* View All Button */}
        <div className="flex justify-center mt-12 md:mt-14">
          <Link
            to="/shop"
            className="group inline-flex items-center justify-center gap-3 px-9 py-3.5 bg-[#17130B] text-[#D4AF37] border border-[#17130B] text-xs font-bold tracking-[2px] rounded-lg hover:bg-[#C9A43B] hover:text-[#17130B] hover:border-[#C9A43B] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-[0_8px_24px_rgba(23,19,11,0.12)]"
          >
            VIEW ALL PRODUCTS
            <FaArrowRight className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSeller;