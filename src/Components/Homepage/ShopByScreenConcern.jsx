import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { BsStars } from "react-icons/bs";

const ShopByScreenConcern = () => {
  const concerns = [
    {
      id: 1,
      title: "Acne & Blemishes",
      subtitle: "Clear, calm & balanced skin",
      count: "18 Products",
      link: "/shop?concern=acne",
      image:
        "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      title: "Dryness & Dehydration",
      subtitle: "Deep hydration & barrier repair",
      count: "24 Products",
      link: "/shop?concern=dryness",
      image:
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&auto=format&fit=crop&q=80",
    },
    {
      id: 3,
      title: "Dullness & Dark Spots",
      subtitle: "Brighten & even out skin tone",
      count: "20 Products",
      link: "/shop?concern=brightening",
      image:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=80",
    },
    {
      id: 4,
      title: "Anti-Aging & Fine Lines",
      subtitle: "Firm, smooth & youthful glow",
      count: "15 Products",
      link: "/shop?concern=anti-aging",
      image:
        "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600&auto=format&fit=crop&q=80",
    },
    {
      id: 5,
      title: "Oily Skin & Pores",
      subtitle: "Oil control & refined texture",
      count: "16 Products",
      link: "/shop?concern=oily-skin",
      image:
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80",
    },
    {
      id: 6,
      title: "Sensitive & Redness",
      subtitle: "Gentle soothing skincare care",
      count: "12 Products",
      link: "/shop?concern=sensitive",
      image:
        "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&auto=format&fit=crop&q=80",
    },
  ];

  return (
    <section className="relative w-full bg-[#FAF9F6] py-14 md:py-18 lg:py-22 overflow-hidden">
      <style>{`
        @keyframes fadeUpConcern {
          0% { opacity: 0; transform: translateY(22px) scale(0.97); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-concern {
          animation: fadeUpConcern 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Soft Ambient Gold Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[660px] h-[250px] bg-[#D4AF37]/10 blur-[130px] rounded-full" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="text-center mb-10 md:mb-14 animate-fade-concern">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EFE6] border border-[#E5DEC9] text-[#A78322] mb-4 shadow-sm">
            <BsStars className="text-xs animate-pulse" />
            <span className="text-[10px] md:text-xs font-semibold tracking-[3px] uppercase">
              Targeted Care
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#17130B] font-semibold tracking-tight">
            Shop by <span className="text-[#A78322]">Skin Concern</span>
          </h2>

          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-12 h-[1px] bg-[#C9A43B]"></span>
            <span className="w-2.5 h-2.5 rotate-45 bg-[#C9A43B] animate-pulse"></span>
            <span className="w-12 h-[1px] bg-[#C9A43B]"></span>
          </div>

          <p className="text-gray-500 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Find the right skincare solution tailored to your unique skin needs
            and reveal a healthier, radiant complexion.
          </p>
        </div>

        {/* Concern Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {concerns.map((item, index) => (
            <Link
              key={item.id}
              to={item.link}
              style={{ animationDelay: `${index * 80}ms` }}
              className="animate-fade-concern group relative h-56 sm:h-64 rounded-2xl overflow-hidden bg-[#17130B] border border-[#EDE8DC] hover:border-[#C9A43B] shadow-[0_8px_28px_rgba(23,19,11,0.08)] hover:shadow-[0_18px_42px_rgba(23,19,11,0.22)] hover:-translate-y-1.5 transition-all duration-500"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Dark Luxury Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#17130B]/90 via-[#17130B]/40 to-transparent transition-opacity duration-500 group-hover:from-[#17130B]/95" />

              {/* Gold Shimmer Sweep on Hover */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent z-10" />

              {/* Top Count Badge */}
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#FAF9F6]/90 backdrop-blur-sm border border-[#E5DEC9] text-[#927323] text-[10px] font-bold tracking-wider uppercase shadow-sm z-20">
                {item.count}
              </span>

              {/* Bottom Content */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-20 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors duration-300 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D6D0C2] mt-1">
                    {item.subtitle}
                  </p>
                </div>

                {/* Circular Arrow Icon */}
                <span className="shrink-0 w-10 h-10 rounded-full bg-[#D4AF37] text-[#17130B] flex items-center justify-center shadow-md group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                  <FaArrowRight
                    size={13}
                    className="-rotate-45 group-hover:rotate-0 transition-transform duration-300"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center mt-10 md:mt-14">
          <Link
            to="/shop?category=skincare"
            className="group inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-3.5 bg-[#17130B] text-[#D4AF37] border border-[#17130B] text-xs font-bold tracking-[2px] rounded-lg hover:bg-[#C9A43B] hover:text-[#17130B] hover:border-[#C9A43B] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-[0_8px_24px_rgba(23,19,11,0.14)]"
          >
            EXPLORE ALL SKINCARE
            <FaArrowRight className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ShopByScreenConcern;