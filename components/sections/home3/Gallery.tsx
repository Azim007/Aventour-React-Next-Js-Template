'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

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
        el: '.four-column-pagination',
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
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1920: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
    }
}

export default function Gallery_Section() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/gallery/gallery-7.jpg" },
        { src: "/assets/images/gallery/gallery-8.jpg" },
        { src: "/assets/images/gallery/gallery-9.jpg" },
        { src: "/assets/images/gallery/gallery-10.jpg" },
    ];

  return (
    <>
        <section className="gallery-style-two">
            <div className="outer-container pl_30 pr_30">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Photo Highlights</span></div>
                    <h2>Moments and Memories</h2>
                    <p className="mt_12">Plan your journey to our most sought-after spots.</p>
                </div>
                <Swiper {...swiperOptions} className="four-item-carousel">
                    <SwiperSlide>
                        <div className="gallery-block-two">
                            <figure className="image-box"><Image src="/assets/images/gallery/gallery-7.jpg" alt="Image" width={442} height={570} priority /></figure>
                            <div className="content-box">
                                <h3><Link href="/index-3">Romania</Link></h3>
                                <div className="view-btn"><Link onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                <p>Snow Trekking in the Carpathian Mountains</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="gallery-block-two">
                            <figure className="image-box"><Image src="/assets/images/gallery/gallery-8.jpg" alt="Image" width={442} height={570} priority /></figure>
                            <div className="content-box">
                                <h3><Link href="/index-3">Kyoto, Japan</Link></h3>
                                <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                <p>Autumn leaves at the Fushimi Inari Shrine.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="gallery-block-two">
                            <figure className="image-box"><Image src="/assets/images/gallery/gallery-9.jpg" alt="Image" width={442} height={570} priority /></figure>
                            <div className="content-box">
                                <h3><Link href="/index-3">Rome, Italy</Link></h3>
                                <div className="view-btn"><Link onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                <p>A walk through history at the Colosseum.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="gallery-block-two">
                            <figure className="image-box"><Image src="/assets/images/gallery/gallery-10.jpg" alt="Image" width={442} height={570} priority /></figure>
                            <div className="content-box">
                                <h3><Link href="/index-3">Santorini, Greece</Link></h3>
                                <div className="view-btn"><Link onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                <p>Sunset over the blue-domed churches.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="gallery-block-two">
                            <figure className="image-box"><Image src="/assets/images/gallery/gallery-8.jpg" alt="Image" width={442} height={570} priority /></figure>
                            <div className="content-box">
                                <h3><Link href="/index-3">Kyoto, Japan</Link></h3>
                                <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                <p>Autumn leaves at the Fushimi Inari Shrine.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                <div className="four-column-pagination dots-style-one"></div>
                </Swiper>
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
