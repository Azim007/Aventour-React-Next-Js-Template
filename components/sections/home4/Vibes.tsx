'use client'
import Image from "next/image";
import Link from "next/link";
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

export default function Vibes_Section() {

  return (
    <>
        <section className="vibes-section pt_110">
            <div className="pattern-layer">
                <div className="pattern-1 t_120" style={{ backgroundImage: "url(/assets/images/shape/shape-27.png)" }}></div>
                <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/shape-28.png)" }}></div>
            </div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Trip Vibes</span></div>
                    <h2>Pick Your Perfect Vibe</h2>
                    <p className="mt_12">Adventure, luxury, culture — your choice, your way.</p>
                </div>
                <Swiper {...swiperOptions} className="four-item-carousel">
                    <SwiperSlide>
                        <div className="vibes-block-one">
                            <div className="title-text"><h3><Link href="/index-3">Adventure Lite</Link></h3></div>
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/vibes-1.jpg" alt="Image" width={270} height={422} priority /></figure>
                                <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                            </div>
                            <span className="text">25+ Destinations</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="vibes-block-one">
                            <div className="title-text"><h3><Link href="/index-3">Island Vibes</Link></h3></div>
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/vibes-2.jpg" alt="Image" width={270} height={422} priority /></figure>
                                <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                            </div>
                            <span className="text">10+ Destinations</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="vibes-block-one">
                            <div className="title-text"><h3><Link href="/index-3">City Breaks</Link></h3></div>
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/vibes-3.jpg" alt="Image" width={270} height={422} priority /></figure>
                                <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                            </div>
                            <span className="text">32+ Destinations</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="vibes-block-one">
                            <div className="title-text"><h3><Link href="/index-3">Wildlife Trails</Link></h3></div>
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/vibes-4.jpg" alt="Image" width={270} height={422} priority /></figure>
                                <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                            </div>
                            <span className="text">18+ Destinations</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="vibes-block-one">
                            <div className="title-text"><h3><Link href="/index-3">Island Vibes</Link></h3></div>
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/vibes-2.jpg" alt="Image" width={270} height={422} priority /></figure>
                                <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                            </div>
                            <span className="text">10+ Destinations</span>
                        </div>
                    </SwiperSlide>
                </Swiper>
                <div className="four-column-pagination dots-style-one"></div>
                <div className="common-lower-text centred pt_20">
                    <p>Discover more unforgettable journeys.</p>
                    <div className="link-box"><Link href="/destination-1"><span>View All Tours</span><i className="flaticon-arrow"></i></Link></div>
                </div>
            </div>
        </section>
    </>
  )
}
