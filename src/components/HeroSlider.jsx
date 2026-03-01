import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay , Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import bannerHero1 from '../img/woman2.jpg';
import bannerHero2 from '../img/woman3.avif';


function HeroSlider() {
  return (
    <>
      <div className="hero">
        <div className="container">
          <Swiper
          loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={true}
            modules={[Pagination , Autoplay]}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={bannerHero1} alt="slider hero 1" />
            </SwiperSlide>
            <SwiperSlide>       
              <img src={bannerHero2} alt="slider hero 1" />
            </SwiperSlide>          
          </Swiper>
        </div>
      </div>
    </>
  );
}

export default HeroSlider;
