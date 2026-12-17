import React, { useState, useEffect } from "react";

const flashProducts = [
  {
    id: 1,
    name: "24K Gold Glow Serum",
    category: "Skincare",
    price: 49,
    oldPrice: 89,
    discount: "45% OFF",
    rating: "4.9",
    sold: 84,
    stock: 100,
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
    gridClass: "md:col-span-2 md:row-span-2 min-h-[420px]",
    featured: true,
    description:
      "Infused with pure 24K gold flakes and hyaluronic acid for an instant radiant, glass-skin finish.",
  },
  {
    id: 2,
    name: "Velvet Matte Lipstick Set",
    category: "Cosmetics",
    price: 34,
    oldPrice: 55,
    discount: "38% OFF",
    rating: "4.8",
    sold: 62,
    stock: 80,
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    gridClass: "md:col-span-2 md:row-span-1 min-h-[205px]",
    horizontal: true,
  },
  {
    id: 3,
    name: "Silk Repair Hair Elixir",
    category: "Hair Care",
    price: 28,
    oldPrice: 45,
    discount: "37% OFF",
    rating: "4.7",
    sold: 41,
    stock: 60,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",
    gridClass: "md:col-span-1 md:row-span-1 min-h-[225px]",
  },
  {
    id: 4,
    name: "Royal Oud Eau de Parfum",
    category: "Fragrance",
    price: 79,
    oldPrice: 120,
    discount: "34% OFF",
    rating: "5.0",
    sold: 91,
    stock: 100,
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80",
    gridClass: "md:col-span-1 md:row-span-1 min-h-[225px]",
  },
  {
    id: 5,
    name: "Botanical Night Cream",
    category: "Skincare",
    price: 39,
    oldPrice: 68,
    discount: "42% OFF",
    rating: "4.8",
    sold: 55,
    stock: 75,
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    gridClass: "md:col-span-2 md:row-span-1 min-h-[210px]",
    horizontal: true,
  },
  {
    id: 6,
    name: "Shea Luxury Body Butter",
    category: "Body Care",
    price: 22,
    oldPrice: 36,
    discount: "39% OFF",
    rating: "4.6",
    sold: 48,
    stock: 70,
    image:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
    gridClass: "md:col-span-2 md:row-span-1 min-h-[210px]",
    horizontal: true,
  },
];

const FlashSell = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 11,
    minutes: 42,
    seconds: 18,
  });
  const [liked, setLiked] = useState({});
  const [added, setAdded] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0)
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = (id) => {
    setAdded((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAdded((prev) => ({ ...prev, [id]: false }));
    }, 1400);
  };

  const formatTime = (num) => String(num).padStart(2, "0");

  return (
    <section className="relative w-full min-h-screen bg-[#0A0A0A] text-white py-20 px-4 sm:px-6 lg:px-12 overflow-hidden">
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes fadeUpCard {
          0% { opacity: 0; transform: translateY(22px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-float-slow {
          animation: floatSlow 4s ease-in-out infinite;
        }
        .animate-fade-up {
          animation: fadeUpCard 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Ambient Gold Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[320px] bg-[#D4AF37]/10 blur-[135px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#3B3219] bg-[#141411] text-[#E5B84B] text-xs font-semibold tracking-[0.18em] uppercase mb-5 shadow-[0_0_20px_rgba(212,175,55,0.08)]">
            <span className="w-2 h-2 rounded-full bg-[#E5B84B] animate-ping" />
            <span>Limited Time Flash Sale</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Flash <span className="text-[#E5B84B]">Sale</span>
          </h2>

          <p className="mt-4 max-w-xl text-[#A3A3A3] text-sm sm:text-base leading-relaxed">
            Exclusive offers on skincare, cosmetics, hair care, and luxury
            fragrances before the countdown ends.
          </p>

          <div className="w-16 h-[3px] rounded-full bg-[#E5B84B] mt-6 mb-8" />

          {/* Countdown Box */}
          <div className="animate-float-slow flex items-center gap-3 sm:gap-4 bg-[#121210] border border-[#2D2818] hover:border-[#E5B84B]/60 transition-colors duration-300 px-5 py-3 rounded-2xl shadow-lg">
            <span className="text-xs uppercase tracking-widest text-[#A3A3A3] hidden sm:inline">
              Ends In:
            </span>
            <div className="flex items-center gap-2">
              {[
                { label: "H", value: formatTime(timeLeft.hours) },
                { label: "M", value: formatTime(timeLeft.minutes) },
                { label: "S", value: formatTime(timeLeft.seconds) },
              ].map((unit, idx) => (
                <React.Fragment key={unit.label}>
                  <div className="flex items-baseline gap-1 bg-[#1A1812] border border-[#3B3219] px-2.5 py-1 rounded-lg">
                    <span className="text-[#E5B84B] font-mono font-bold text-base sm:text-lg">
                      {unit.value}
                    </span>
                    <span className="text-[10px] text-[#A3A3A3]">
                      {unit.label}
                    </span>
                  </div>
                  {idx < 2 && (
                    <span className="text-[#E5B84B] font-bold animate-pulse">
                      :
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Different Size Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 auto-rows-auto">
          {flashProducts.map((product, index) => {
            const soldPercent = Math.round((product.sold / product.stock) * 100);

            return (
              <div
                key={product.id}
                style={{ animationDelay: `${index * 90}ms` }}
                className={`animate-fade-up group relative rounded-2xl bg-[#121210] border border-[#2D2818] hover:border-[#E5B84B]/80 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 shadow-xl hover:shadow-[0_14px_38px_rgba(212,175,55,0.14)] ${product.gridClass}`}
              >
                {/* Gold Shimmer Sweep */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-[#E5B84B]/10 to-transparent z-20" />

                <div
                  className={`relative w-full h-full flex ${
                    product.horizontal
                      ? "flex-col sm:flex-row"
                      : "flex-col justify-between"
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`relative overflow-hidden ${
                      product.featured
                        ? "w-full h-64 md:h-[62%]"
                        : product.horizontal
                        ? "w-full sm:w-[44%] h-48 sm:h-full"
                        : "w-full h-40"
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121210] via-[#121210]/20 to-transparent" />

                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#E5B84B] text-[#0A0A0A] text-[11px] font-bold tracking-wide shadow-md">
                      {product.discount}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleLike(product.id)}
                      className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-[#0A0A0A]/75 backdrop-blur-sm border border-[#3B3219] hover:border-[#E5B84B] transition-all duration-300 active:scale-90 z-10 cursor-pointer"
                      aria-label="Wishlist"
                    >
                      <span
                        className={`text-sm transition-transform duration-300 ${
                          liked[product.id]
                            ? "scale-125 text-[#E5B84B]"
                            : "text-[#A3A3A3] group-hover:text-white"
                        }`}
                      >
                        {liked[product.id] ? "♥" : "♡"}
                      </span>
                    </button>
                  </div>

                  {/* Details */}
                  <div
                    className={`relative flex flex-col justify-between p-5 ${
                      product.horizontal ? "w-full sm:w-[56%]" : "flex-1"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#E5B84B]">
                          {product.category}
                        </span>
                        <span className="text-xs text-[#E5B84B] font-medium">
                          ★ {product.rating}
                        </span>
                      </div>

                      <h3
                        className={`font-bold text-white group-hover:text-[#E5B84B] transition-colors duration-300 leading-snug ${
                          product.featured ? "text-2xl mb-2" : "text-base mb-1"
                        }`}
                      >
                        {product.name}
                      </h3>

                      {product.featured && (
                        <p className="text-sm text-[#A3A3A3] mb-4 line-clamp-2">
                          {product.description}
                        </p>
                      )}
                    </div>

                    {(product.featured || product.horizontal) && (
                      <div className="mb-3">
                        <div className="flex justify-between text-[11px] text-[#A3A3A3] mb-1">
                          <span>Sold: {soldPercent}%</span>
                          <span className="text-[#E5B84B]">
                            {product.stock - product.sold} left
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-[#1F1C14] rounded-full overflow-hidden">
                          <div
                            style={{ width: `${soldPercent}%` }}
                            className="h-full bg-gradient-to-r from-[#B88D2A] to-[#F2C95C] rounded-full transition-all duration-700 group-hover:brightness-110"
                          />
                        </div>
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#2D2818] flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-[#E5B84B]">
                          ${product.price}
                        </span>
                        <span className="text-xs text-[#6B6B6B] line-through">
                          ${product.oldPrice}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-300 active:scale-95 cursor-pointer ${
                          added[product.id]
                            ? "bg-[#E5B84B] text-[#0A0A0A] shadow-[0_0_16px_rgba(229,184,75,0.4)]"
                            : "bg-[#1C1A12] border border-[#3B3219] text-[#E5B84B] hover:bg-[#E5B84B] hover:text-[#0A0A0A]"
                        }`}
                      >
                        {added[product.id] ? "Added ✓" : "Buy Now"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FlashSell;