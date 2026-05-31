'use client'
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

export default function Journey_Section() {

  return (
    <>
        <section className="journey-section bg-color-1">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-33.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Global Journey</span></div>
                    <h2>World&apos;s Favorite Travel Cities</h2>
                    <p className="mt_12">Plan your journey to our most sought-after spots.</p>
                </div>
                <Swiper {...swiperOptions} className="theme_carousel testimonial-carousel">
                    <SwiperSlide>
                        <div className="journey-block-one">
                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-29.png)" }}></div>
                            <span className="text">Travel around</span>
                            <h3>Africa</h3>
                            <ul className="list-item pb_20 clearfix">
                                <li><i className="flaticon-arrow-1"></i><span>Cape Town</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Marrakech</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Cairo</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Nairobi</span></li>
                            </ul>
                            <div className="link-box"><Link href="/index-3"><span>More Destinations</span><i className="flaticon-arrow"></i></Link></div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="journey-block-one">
                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-30.png)" }}></div>
                            <span className="text">Travel around</span>
                            <h3>Europe</h3>
                            <ul className="list-item pb_20 clearfix">
                                <li><i className="flaticon-arrow-1"></i><span>Paris</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Rome</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Barcelona</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Amsterdam</span></li>
                            </ul>
                            <div className="link-box"><Link href="/index-3"><span>More Destinations</span><i className="flaticon-arrow"></i></Link></div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="journey-block-one">
                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-31.png)" }}></div>
                            <span className="text">Travel around</span>
                            <h3>South America</h3>
                            <ul className="list-item pb_20 clearfix">
                                <li><i className="flaticon-arrow-1"></i><span>Rio de Janeiro</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Buenos Aires</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Lima</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Santiago</span></li>
                            </ul>
                            <div className="link-box"><Link href="/index-3"><span>More Destinations</span><i className="flaticon-arrow"></i></Link></div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="journey-block-one">
                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-32.png)" }}></div>
                            <span className="text">Travel around</span>
                            <h3>Asia</h3>
                            <ul className="list-item pb_20 clearfix">
                                <li><i className="flaticon-arrow-1"></i><span>Tokyo</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Bangkok</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Bali</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Dubai</span></li>
                            </ul>
                            <div className="link-box"><Link href="/index-3"><span>More Destinations</span><i className="flaticon-arrow"></i></Link></div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="journey-block-one">
                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-30.png)" }}></div>
                            <span className="text">Travel around</span>
                            <h3>Europe</h3>
                            <ul className="list-item pb_20 clearfix">
                                <li><i className="flaticon-arrow-1"></i><span>Paris</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Rome</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Barcelona</span></li>
                                <li><i className="flaticon-arrow-1"></i><span>Amsterdam</span></li>
                            </ul>
                            <div className="link-box"><Link href="/index-3"><span>More Destinations</span><i className="flaticon-arrow"></i></Link></div>
                        </div>
                    </SwiperSlide>
                    <div className="four-column-pagination dots-style-one"></div>
                </Swiper>
            </div>
        </section>
    </>
  )
}
