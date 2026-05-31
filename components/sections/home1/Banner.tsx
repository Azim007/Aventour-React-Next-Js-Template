'use client'

import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Link from "next/link";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation, EffectFade],

    slidesPerView: 1,
    spaceBetween: 0,

    loop: true,

    speed: 1800, // 👈 smooth transition duration

    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },

    effect: "fade",

    fadeEffect: {
        crossFade: true, // 👈 smoother fade blending
    },

    navigation: {
        nextEl: '.banner-next-btn',
        prevEl: '.banner-prev-btn',
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
        },
        575: {
            slidesPerView: 1,
        },
        767: {
            slidesPerView: 1,
        },
        991: {
            slidesPerView: 1,
        },
        1199: {
            slidesPerView: 1,
        },
        1350: {
            slidesPerView: 1,
        },
    }
}

export default function Banner() {
  return (
    <>
        <section className="banner-section">
            <Swiper {...swiperOptions} className="banner-carousel">
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-1.jpg)" }}></div>
                        <div className="auto-container">
                            <div className="content-box">
                                <div className="sub-title"><i className="flaticon-parachuting"></i><span>Hey Explorer!</span></div>
                                <h2>Enjoy the <br />best adventure <br />in the nature</h2>
                                <div className="inner-box">
                                    <div className="text-box">
                                        <p>From tropical escapes to cultural tours, we expertly design travel experiences that fit your dreams and budget.</p>
                                        <Link href="/" className="theme-btn"><span>See Adventures</span><i className="flaticon-arrow"></i></Link>
                                    </div>
                                    <div className="price-box centred">
                                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-2.svg)" }}></div>
                                        <h5>Adventure starts at</h5>
                                        <span className="price">$499</span>
                                        <span className="text">Person</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-2.jpg)" }}></div>
                        <div className="auto-container">
                            <div className="content-box">
                                <div className="sub-title"><i className="flaticon-parachuting"></i><span>Escape the Ordinary</span></div>
                                <h2>Let’s go where <br />the map dares <br />not go</h2>
                                <div className="inner-box">
                                    <div className="text-box">
                                        <p>Step off the beaten path and explore hidden gems, untamed beauty, and unforgettable places beyond the typical tourist trail.</p>
                                        <Link href="/" className="theme-btn"><span>See Adventures</span><i className="flaticon-arrow"></i></Link>
                                    </div>
                                    <div className="price-box centred">
                                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-2.svg)" }}></div>
                                        <h5>Adventure starts at</h5>
                                        <span className="price">$299</span>
                                        <span className="text">Person</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-3.jpg)" }}></div>
                        <div className="auto-container">
                            <div className="content-box">
                                <div className="sub-title"><i className="flaticon-parachuting"></i><span>The Island Life</span></div>
                                <h2>Find your island bliss, far from the ordinary</h2>
                                <div className="inner-box">
                                    <div className="text-box">
                                        <p>Unwind on sun-kissed shores, embrace serenity, and experience a tropical escape unlike anything you&apos;ve known.</p>
                                        <Link href="/" className="theme-btn"><span>See Adventures</span><i className="flaticon-arrow"></i></Link>
                                    </div>
                                    <div className="price-box centred">
                                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-2.svg)" }}></div>
                                        <h5>Adventure starts at</h5>
                                        <span className="price">$799</span>
                                        <span className="text">Person</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <div className="banner-navigation">
                    <button className="banner-prev-btn"><i className="flaticon-arrow-1"></i></button>
                    <button className="banner-next-btn"><i className="flaticon-arrow-1"></i></button>
                </div>
            </Swiper>
        </section>
    </>
  )
}
