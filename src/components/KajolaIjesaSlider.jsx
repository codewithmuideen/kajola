'use client';

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import images from "../constants/images";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const slides = [
  {
    image: images.slider0,
    badge: "Royal Heritage",
    title: "KAJOLA-IJESA",
    subtitle: "Land of Valor & Virtue",
    caption: "A cradle of Ijesa royalty, where tradition meets destiny.",
  },
  {
    image: images.slider1,
    badge: "Monarchy",
    title: "LOOJA",
    subtitle: "Custodian of the Crown",
    caption: "A leader uniting the past, the present, and the future.",
  },
  {
    image: images.slider2,
    badge: "Culture & Festival",
    title: "ODUN OBOKUN",
    subtitle: "Festival of Unity",
    caption: "Drums echo, colors dance - the heartbeat of our ancestors lives.",
  },
  {
    image: images.slider3,
    badge: "Leadership",
    title: "THE HIGH CHIEFS",
    subtitle: "Pillars of Tradition",
    caption: "Guardians of culture, justice and ancestral wisdom.",
  },
  {
    image: images.slider4,
    badge: "Development",
    title: "COMMUNITY RISING",
    subtitle: "Together We Build",
    caption: "Youth, elders, and women forging a legacy of progress.",
  },
];

export default function KajolaIjesaSlider() {
  return (
    <div className="relative w-full h-screen overflow-hidden">

      <Swiper
        modules={[EffectCoverflow, Pagination, Autoplay]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        loop={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 40,
          stretch: 0,
          depth: 280,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={{
          clickable: true,
          el: ".swiper-pagination",
        }}
        className="h-full"
      >

        {slides.map((slide, index) => (
          <SwiperSlide
            key={index}
            className="relative w-[85%] md:w-[65%] lg:w-[55%] h-full rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />

            {/* gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black/90" />

            {/* content */}
            <div className="absolute bottom-16 left-0 w-full px-6 text-center text-white">
              <span className="inline-block px-5 py-1 rounded-full bg-amber-600 text-xs font-bold uppercase tracking-wide shadow-lg">
                {slide.badge}
              </span>

              <h1 className="mt-5 text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-2xl animate-fadeUp">
                {slide.title}
              </h1>

              <p className="mt-2 text-xl md:text-3xl font-semibold text-amber-400 animate-fadeUp delay-150">
                {slide.subtitle}
              </p>

              <p className="mt-4 text-base md:text-lg opacity-90 max-w-xl mx-auto animate-fadeUp delay-300">
                {slide.caption}
              </p>

              <div className="mt-6 flex justify-center gap-4 animate-fadeUp delay-500">
                <a
                  href="/about"
                  className="px-6 py-3 bg-amber-600 text-black font-bold rounded-lg hover:bg-amber-500 transition-all shadow-xl"
                >
                  Learn More
                </a>
                <a
                  href="/community"
                  className="px-6 py-3 border-2 border-amber-600 text-amber-400 font-bold rounded-lg hover:bg-amber-600 hover:text-black transition-all"
                >
                  Join Us
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* pagination indicators */}
        <div className="swiper-pagination !bottom-6" />
      </Swiper>

      {/* custom styling */}
      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeUp {
          animation: fadeUp 1s ease forwards;
        }

        /* premium gold pagination */
        .swiper-pagination-bullet {
          width: 14px;
          height: 14px;
          background: rgba(255, 193, 7, 0.4);
          border: 2px solid #fbbf24;
          opacity: 0.7;
          margin: 0 6px !important;
          transition: 0.4s;
        }
        .swiper-pagination-bullet-active {
          background: #fbbf24 !important;
          opacity: 1;
          transform: scale(1.35);
          box-shadow: 0 0 18px rgba(251, 191, 36, 0.9);
        }
      `}</style>
    </div>
  );
}
