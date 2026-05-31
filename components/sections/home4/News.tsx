'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    // Pagination
    pagination: {
        el: '.two-column-pagination',
        clickable: true,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1400: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1920: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
    }
}

export default function News_Section() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/news/news-7.jpg" },
        { src: "/assets/images/news/news-8.jpg" },
        { src: "/assets/images/news/news-9.jpg" },
    ];

  return (
    <>
        <section className="news-style-four">
            <div className="auto-container">
                <div className="sec-title">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Blog Post</span></div>
                    <h2>Latest From the Blog</h2>
                    <div className="common-lower-text">
                        <p>Continue your adventure through our blog.</p>
                        <div className="link-box"><Link href="blog-3.html"><span>All Blog Post</span><i className="flaticon-arrow"></i></Link></div>
                    </div>
                </div>
            </div>
            <div className="outer-container p_relative pl_50">
                <div className="slider-content">
                    <Swiper {...swiperOptions} className="two-item-carousel">
                        <SwiperSlide>
                            <div className="news-block-three">
                                <div className="row align-items-center">
                                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/news/news-7.jpg" alt="Image" width={370} height={350} priority /></figure>
                                            <div className="view-btn"><Link onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                                        <div className="content-box">
                                            <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                            <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jun 28, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                                <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>20 Cmts</span></li>
                                            </ul>
                                            <p>Discover affordable ways to enjoy luxury travel—from stylish stays...</p>
                                            <div className="link-box"><Link href="/blog-details"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="news-block-three">
                                <div className="row align-items-center">
                                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/news/news-8.jpg" alt="Image" width={370} height={350} priority /></figure>
                                            <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                                        <div className="content-box">
                                            <div className="category-box"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
                                            <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
                                                <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>13 Cmts</span></li>
                                            </ul>
                                            <p>Discover affordable ways to enjoy luxury travel—from stylish stays...</p>
                                            <div className="link-box"><Link href="/blog-details"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="news-block-three">
                                <div className="row align-items-center">
                                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/news/news-9.jpg" alt="Image" width={370} height={350} priority /></figure>
                                            <div className="view-btn"><Link onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                                        <div className="content-box">
                                            <div className="category-box"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
                                            <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jun 28, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                                <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>17 Cmts</span></li>
                                            </ul>
                                            <p>Discover affordable ways to enjoy luxury travel—from stylish stays...</p>
                                            <div className="link-box"><Link href="/blog-details"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                    <div className="two-column-pagination dots-style-one"></div>
                </div>
            </div>
            <Lightbox
            open={open}
            index={index}
            close={() => setOpen(false)}
            slides={slides}
            />
        </section>
    </>
  )
}
