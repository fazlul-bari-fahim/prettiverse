import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import heroOne from "../../Assets/heroone.jpg";
import heroTwo from "../../Assets/herotwo.jpg";
import heroThree from "../../Assets/herothree.jpg";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: heroOne,
      tag: "01 / SKINCARE",
      alt: "Prettiverse Premium Skincare Collection",
    },
    {
      id: 2,
      image: heroTwo,
      tag: "02 / COSMETICS",
      alt: "Prettiverse Premium Cosmetics Collection",
    },
    {
      id: 3,
      image: heroThree,
      tag: "03 / SIGNATURE",
      alt: "Prettiverse Beauty Collection",
    },
  ];

  // Next Slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Previous Slide
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative w-full bg-[#FAF9F6] text-[#17130B] py-6 md:py-8 lg:py-10 overflow-hidden">
      <style>{`
        @keyframes heroRise {
          0% { opacity: 0; transform: translateY(18px) scale(0.985); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes lightGoldSweep {
          0% { transform: translateX(-130%) skewX(-18deg); }
          100% { transform: translateX(240%) skewX(-18deg); }
        }
        .animate-hero-rise {
          animation: heroRise 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .group:hover .animate-light-sweep {
          animation: lightGoldSweep 1.1s ease-in-out forwards;
        }
      `}</style>

      {/* Soft Warm Gold Glow on Off-White */}
      <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[680px] h-[260px] bg-[#D4AF37]/15 blur-[120px] rounded-full" />

      <div className="relative max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-10 animate-hero-rise">
        {/* Hero Carousel Frame */}
        <div className="group relative w-full aspect-[3/2] md:aspect-[16/9] overflow-hidden rounded-xl md:rounded-2xl bg-[#F3EFE6] border border-[#E5DEC9] hover:border-[#C9A43B]/70 transition-colors duration-500 shadow-[0_12px_36px_rgba(23,19,11,0.08)]">
          {/* Shimmer Sweep on Hover */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 group-hover:opacity-100 animate-light-sweep z-10" />

          {/* Slides */}
          {slides.map((slide, index) => {
            const isActive = currentSlide === index;

            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isActive
                    ? "opacity-100 visible scale-100"
                    : "opacity-0 invisible scale-105"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className={`w-full h-full object-contain object-center transition-transform duration-[4500ms] ease-out ${
                    isActive ? "scale-100" : "scale-105"
                  }`}
                />

                {/* Subtle Bottom Fade into Warm Cream */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17130B]/25 via-transparent to-transparent" />

                {/* Floating Slide Tag Badge */}
                <div
                  className={`hidden sm:flex items-center gap-2.5 absolute top-4 left-4 md:top-6 md:left-6 px-4 py-1.5 rounded-full bg-[#FAF9F6]/90 backdrop-blur-md border border-[#C9A43B]/40 shadow-sm transition-all duration-700 ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-3"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#C9A43B] animate-pulse" />
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#927323]">
                    {slide.tag}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Previous Button */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute cursor-pointer left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-full bg-[#FAF9F6]/90 backdrop-blur-md text-[#927323] border border-[#C9A43B]/45 hover:bg-[#C9A43B] hover:text-[#17130B] hover:border-[#C9A43B] hover:scale-105 active:scale-95 transition-all duration-300 shadow-md"
          >
            <FaChevronLeft className="text-xs md:text-sm" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute cursor-pointer right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-full bg-[#FAF9F6]/90 backdrop-blur-md text-[#927323] border border-[#C9A43B]/45 hover:bg-[#C9A43B] hover:text-[#17130B] hover:border-[#C9A43B] hover:scale-105 active:scale-95 transition-all duration-300 shadow-md"
          >
            <FaChevronRight className="text-xs md:text-sm" />
          </button>

          {/* Carousel Indicators */}
          <div className="absolute bottom-3.5 md:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 bg-[#FAF9F6]/85 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#E5DEC9] shadow-sm">
            {slides.map((slide, index) => (
              <button
                type="button"
                key={slide.id}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentSlide === index ? "true" : undefined}
                className={`cursor-pointer h-2 rounded-full transition-all duration-500 ${
                  currentSlide === index
                    ? "w-8 bg-[#C9A43B] shadow-[0_0_10px_rgba(201,164,59,0.5)]"
                    : "w-2 bg-[#C9A43B]/35 hover:bg-[#C9A43B]/75"
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3.5 sm:gap-5 mt-6 md:mt-8">
          {/* Shop Skincare */}
          <Link
            to="/shop?category=skincare"
            className="group relative overflow-hidden w-full sm:w-auto min-w-[220px] flex items-center justify-center gap-3 px-7 py-3.5 bg-[#C9A43B] border border-[#C9A43B] text-[#17130B] text-xs md:text-sm font-bold tracking-[1.5px] rounded-lg hover:bg-[#b8932e] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-[0_6px_20px_rgba(201,164,59,0.25)]"
          >
            <span>SHOP SKINCARE</span>
            <FaArrowRight className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>

          {/* Shop Cosmetics */}
          <Link
            to="/shop?category=cosmetics"
            className="group relative overflow-hidden w-full sm:w-auto min-w-[220px] flex items-center justify-center gap-3 px-7 py-3.5 bg-[#FAF9F6] border border-[#C9A43B] text-[#927323] text-xs md:text-sm font-bold tracking-[1.5px] rounded-lg hover:bg-[#C9A43B] hover:text-[#17130B] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
          >
            <span>SHOP COSMETICS</span>
            <FaArrowRight className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;