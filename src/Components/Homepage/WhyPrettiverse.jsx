import React from "react";
import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaShieldAlt,
  FaShippingFast,
  FaAward,
  FaArrowRight,
  FaHeart,
} from "react-icons/fa";
import { BsStars } from "react-icons/bs";

const WhyPrettiverse = () => {
  const features = [
    {
      id: 1,
      icon: FaLeaf,
      badge: "01 / PURE FORMULAS",
      title: "Skin-Loving Ingredients",
      description:
        "Thoughtfully crafted formulas with gentle, effective actives designed to nourish and protect your natural glow.",
    },
    {
      id: 2,
      icon: FaShieldAlt,
      badge: "02 / 100% AUTHENTIC",
      title: "Quality & Safety Assured",
      description:
        "Every skincare and cosmetic product goes through strict quality checks so you can shop with complete confidence.",
    },
    {
      id: 3,
      icon: FaAward,
      badge: "03 / LUXURY STANDARD",
      title: "Curated Beauty Essentials",
      description:
        "From everyday skincare staples to statement makeup, every piece is handpicked for high performance and elegance.",
    },
    {
      id: 4,
      icon: FaShippingFast,
      badge: "04 / FAST DELIVERY",
      title: "Smooth & Reliable Service",
      description:
        "Careful protective packaging, quick dispatch, and responsive support from cart checkout to your doorstep.",
    },
  ];

  const stats = [
    { value: "10K+", label: "Happy Customers" },
    { value: "100%", label: "Authentic Products" },
    { value: "4.9★", label: "Average Rating" },
    { value: "24/7", label: "Customer Care" },
  ];

  return (
    <section className="relative w-full bg-[#F5F0DF] py-14 md:py-18 lg:py-22 overflow-hidden">
      <style>{`
        @keyframes fadeUpWhy {
          0% { opacity: 0; transform: translateY(22px) scale(0.97); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes floatBadge {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .animate-fade-why {
          animation: fadeUpWhy 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-float-badge {
          animation: floatBadge 3.8s ease-in-out infinite;
        }
      `}</style>

      {/* Soft Warm Gold Ambient Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[260px] bg-[#D4AF37]/15 blur-[130px] rounded-full" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14 animate-fade-why">
          <div className="inline-flex items-center gap-2 bg-[#17130B] text-[#D4AF37] px-5 py-2 rounded-full mb-4 shadow-md border border-[#393323]">
            <BsStars className="text-xs animate-pulse" />
            <span className="text-[10px] sm:text-xs font-bold tracking-[2.5px] uppercase">
              The Prettiverse Promise
            </span>
            <BsStars className="text-xs animate-pulse" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#17130B] tracking-tight">
            Why <span className="text-[#927323]">Prettiverse</span>?
          </h2>

          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-12 h-[1px] bg-[#927323]" />
            <span className="w-2.5 h-2.5 rotate-45 bg-[#C9A43B] animate-pulse" />
            <span className="w-12 h-[1px] bg-[#927323]" />
          </div>

          <p className="text-sm sm:text-base text-[#756C57] mt-4 max-w-xl mx-auto leading-relaxed">
            We combine luxury aesthetics, trusted formulations, and a seamless
            shopping experience made for your daily beauty ritual.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((item, index) => {
            const IconComponent = item.icon;

            return (
              <div
                key={item.id}
                style={{ animationDelay: `${index * 80}ms` }}
                className="animate-fade-why group relative bg-[#FAF9F6] border border-[#E5DEC9] hover:border-[#C9A43B] rounded-2xl p-6 overflow-hidden shadow-[0_8px_28px_rgba(23,19,11,0.06)] hover:shadow-[0_18px_40px_rgba(23,19,11,0.14)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between"
              >
                {/* Gold Shimmer Sweep on Hover */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent z-10" />

                <div>
                  {/* Top Row: Icon + Badge */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#17130B] text-[#D4AF37] border border-[#393323] flex items-center justify-center shadow-md group-hover:bg-[#C9A43B] group-hover:text-[#17130B] group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                      <IconComponent className="text-lg" />
                    </div>

                    <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#927323] bg-[#F3EFE6] px-2.5 py-1 rounded-full border border-[#E5DEC9]">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-[#17130B] group-hover:text-[#927323] transition-colors duration-300 mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6655] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Accent Line */}
                <div className="mt-6 pt-4 border-t border-[#EDE8DC] flex items-center justify-between text-[11px] font-semibold text-[#927323]">
                  <span>Verified Standard</span>
                  <span className="w-6 h-[2px] bg-[#C9A43B] group-hover:w-12 transition-all duration-500 rounded-full" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Banner + Stats Strip */}
        <div
          style={{ animationDelay: "320ms" }}
          className="animate-fade-why mt-10 md:mt-12 rounded-2xl bg-[#17130B] border border-[#393323] p-6 sm:p-8 lg:p-10 shadow-[0_16px_42px_rgba(23,19,11,0.2)] relative overflow-hidden"
        >
          {/* Subtle Gold Glow Inside Banner */}
          <div className="pointer-events-none absolute -right-20 -top-20 w-64 h-64 bg-[#D4AF37]/15 blur-[90px] rounded-full" />

          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                style={{ animationDelay: `${idx * 120}ms` }}
                className="animate-float-badge flex flex-col items-center justify-center p-3 rounded-xl bg-[#201B10]/80 border border-[#393323]/80 hover:border-[#D4AF37]/60 transition-colors duration-300"
              >
                <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#D4AF37] tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-[#D6D0C2] mt-1 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom CTA Inside Banner */}
          <div className="relative mt-8 pt-6 border-t border-[#2E291C] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#D6D0C2] flex items-center gap-2 text-center sm:text-left">
              <FaHeart className="text-[#D4AF37] shrink-0" />
              <span>
                Elevate your skincare & makeup collection with Prettiverse today.
              </span>
            </p>

            <Link
              to="/shop"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3 bg-[#D4AF37] text-[#17130B] text-xs font-bold tracking-[1.8px] rounded-lg hover:bg-white hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-md shrink-0"
            >
              <span>START SHOPPING</span>
              <FaArrowRight className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyPrettiverse;