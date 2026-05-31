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

export default function Travel_Section() {

  return (
    <>
        <section className="travel-section centred">
            <div className="shape-box">
                <div className="shape-1" style={{ backgroundImage: "url(/assets/images/shape/shape-14.png)" }}></div>
                <div className="shape-2" style={{ backgroundImage: "url(/assets/images/shape/shape-15.png)" }}></div>
            </div>
            <div className="auto-container">
                <div className="sec-title">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Travel Styles</span></div>
                    <h2>Choose Your Travel Style</h2>
                    <p className="mt_12">Adventure, luxury, culture — your choice, your way.</p>
                </div>
                <Swiper {...swiperOptions} className="four-item-carousel">
                    <SwiperSlide>
                        <div className="travel-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/travel-1.jpg" alt="Image" width={270} height={300} priority /></figure>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-30.png" alt="Icon" width={42} height={35} priority /></div>
                                </div>
                                <span className="text">25+ Places</span>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2"><span>Adventure Lite</span><i className="flaticon-arrow"></i></Link></h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="travel-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/travel-2.jpg" alt="Image" width={270} height={300} priority /></figure>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-31.png" alt="Icon" width={40} height={40} priority /></div>
                                </div>
                                <span className="text">10+ Places</span>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2"><span>Island Vibes</span><i className="flaticon-arrow"></i></Link></h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="travel-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/travel-3.jpg" alt="Image" width={270} height={300} priority /></figure>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-32.png" alt="Icon" width={40} height={36} priority /></div>
                                </div>
                                <span className="text">32+ Places</span>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2"><span>City Breaks</span><i className="flaticon-arrow"></i></Link></h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="travel-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/travel-4.jpg" alt="Image" width={270} height={300} priority /></figure>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-33.png" alt="Icon" width={40} height={38} priority /></div>
                                </div>
                                <span className="text">18+ Places</span>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2"><span>Wildlife Trails</span><i className="flaticon-arrow"></i></Link></h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="travel-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/travel-1.jpg" alt="Image" width={270} height={300} priority /></figure>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-30.png" alt="Icon" width={42} height={35} priority /></div>
                                </div>
                                <span className="text">25+ Places</span>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2"><span>Adventure Lite</span><i className="flaticon-arrow"></i></Link></h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="travel-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/travel-2.jpg" alt="Image" width={270} height={300} priority /></figure>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-31.png" alt="Icon" width={40} height={40} priority /></div>
                                </div>
                                <span className="text">10+ Places</span>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2"><span>Island Vibes</span><i className="flaticon-arrow"></i></Link></h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="travel-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/travel-3.jpg" alt="Image" width={270} height={300} priority /></figure>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-32.png" alt="Icon" width={40} height={36} priority /></div>
                                </div>
                                <span className="text">32+ Places</span>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2"><span>City Breaks</span><i className="flaticon-arrow"></i></Link></h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="travel-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/travel-4.jpg" alt="Image" width={270} height={300} priority /></figure>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-33.png" alt="Icon" width={40} height={38} priority /></div>
                                </div>
                                <span className="text">18+ Places</span>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2"><span>Wildlife Trails</span><i className="flaticon-arrow"></i></Link></h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <div className="four-column-pagination dots-style-one"></div>
                </Swiper>
                <div className="lower-text centred">
                    <p>Discover more unforgettable journeys.</p>
                    <div className="link-box"><Link href="/index-2"><span>View All Tours</span><i className="flaticon-arrow"></i></Link></div>
                </div>
            </div>
        </section>
    </>
  )
}
