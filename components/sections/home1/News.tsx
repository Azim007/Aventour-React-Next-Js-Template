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
        el: '.three-item-pagination',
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
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1400: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1920: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    }
}

export default function News_Section() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/news/news-1.jpg" },
        { src: "/assets/images/news/news-2.jpg" },
        { src: "/assets/images/news/news-3.jpg" },
    ];

  return (
    <>
        <section className="news-section">
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Blog Post</span></div>
                    <h2>Latest From the Blog</h2>
                    <p className="mt_12">Travel planning has never been easier.</p>
                </div>
                <Swiper {...swiperOptions} className="three-item-carousel">
                    <SwiperSlide>
                        <div className="news-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-1.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="view-btn"><Link onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                <h3><Link href="/blog-details">How to Travel Smart: Tips for First-time Travelers</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">  
                                        <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                        <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
                                    </ul>
                                    <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="news-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-2.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <div className="category-box"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
                                <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">  
                                        <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 28, 2025</span></li>
                                        <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                    </ul>
                                    <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="news-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-3.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="view-btn"><Link onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <div className="category-box"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">  
                                        <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 10, 2025</span></li>
                                        <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">David</Link></li>
                                    </ul>
                                    <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="news-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-1.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="view-btn"><Link onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                <h3><Link href="/blog-details">How to Travel Smart: Tips for First-time Travelers</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">  
                                        <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                        <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
                                    </ul>
                                    <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="news-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-2.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="view-btn"><Link onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <div className="category-box"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
                                <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">  
                                        <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 28, 2025</span></li>
                                        <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                    </ul>
                                    <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="news-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-3.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="view-btn"><Link onClick={() => { setIndex(5); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <div className="category-box"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">  
                                        <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 10, 2025</span></li>
                                        <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">David</Link></li>
                                    </ul>
                                    <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <div className="three-item-pagination dots-style-one"></div>
                </Swiper>
                <div className="lower-text centred">
                    <p>Continue your adventure through our blog.</p>
                    <div className="link-box"><Link href="/blog"><span>All Blog Post</span><i className="flaticon-arrow"></i></Link></div>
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
