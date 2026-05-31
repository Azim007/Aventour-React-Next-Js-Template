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

export default function Package_Section() {

  return (
    <>
        <section className="package-section">
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Tour Package</span></div>
                    <h2>Popular Travel Packages</h2>
                    <p className="mt_12">Plan your journey to our most sought-after spots.</p>
                </div>
                <Swiper {...swiperOptions} className="three-item-carousel">
                    <SwiperSlide>
                        <div className="package-block-one">
                            <div className="inner-box">
                                <div className="title-box">
                                    <div className="location"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                    <h3><Link href="/">Sunset & Spice Retreat</Link></h3>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/resource/package-1.png" alt="Image" width={350} height={290} priority /></figure>
                                </div>
                                <div className="lower-content">
                                    <div className="price-rating">
                                        <div className="price"><span className="special-text">$849</span><span className="text">/ Traveler</span></div>
                                        <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="duration-box">
                                            <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                            <div className="text-box">
                                                <span>Duration</span>
                                                <p>7 Days - 6 Nights</p>
                                            </div>
                                        </div>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="package-block-one">
                            <div className="inner-box">
                                <div className="title-box">
                                    <div className="location"><i className="flaticon-location"></i><span>Nepal</span></div>
                                    <h3><Link href="/">Himalayan Adventure Trail</Link></h3>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/resource/package-2.png" alt="Image" width={350} height={290} priority /></figure>
                                </div>
                                <div className="lower-content">
                                    <div className="price-rating">
                                        <div className="price"><span className="special-text">$1,120</span><span className="text">/ Traveler</span></div>
                                        <div className="rating"><i className="flaticon-star"></i><span>4.5</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="duration-box">
                                            <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                            <div className="text-box">
                                                <span>Duration</span>
                                                <p>8 Days - 7 Nights</p>
                                            </div>
                                        </div>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="package-block-one">
                            <div className="inner-box">
                                <div className="title-box">
                                    <div className="location"><i className="flaticon-location"></i><span>Paris, Rome</span></div>
                                    <h3><Link href="/">European City Explorer</Link></h3>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/resource/package-3.png" alt="Image" width={350} height={290} priority /></figure>
                                </div>
                                <div className="lower-content">
                                    <div className="price-rating">
                                        <div className="price"><span className="special-text">$1,899</span><span className="text">/ Traveler</span></div>
                                        <div className="rating"><i className="flaticon-star"></i><span>5.0</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="duration-box">
                                            <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                            <div className="text-box">
                                                <span>Duration</span>
                                                <p>9 Days - 8 Nights</p>
                                            </div>
                                        </div>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="package-block-one">
                            <div className="inner-box">
                                <div className="title-box">
                                    <div className="location"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                    <h3><Link href="/">Sunset & Spice Retreat</Link></h3>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/resource/package-1.png" alt="Image" width={350} height={290} priority /></figure>
                                </div>
                                <div className="lower-content">
                                    <div className="price-rating">
                                        <div className="price"><span className="special-text">$849</span><span className="text">/ Traveler</span></div>
                                        <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="duration-box">
                                            <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                            <div className="text-box">
                                                <span>Duration</span>
                                                <p>7 Days - 6 Nights</p>
                                            </div>
                                        </div>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="package-block-one">
                            <div className="inner-box">
                                <div className="title-box">
                                    <div className="location"><i className="flaticon-location"></i><span>Nepal</span></div>
                                    <h3><Link href="/">Himalayan Adventure Trail</Link></h3>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/resource/package-2.png" alt="Image" width={350} height={290} priority /></figure>
                                </div>
                                <div className="lower-content">
                                    <div className="price-rating">
                                        <div className="price"><span className="special-text">$1,120</span><span className="text">/ Traveler</span></div>
                                        <div className="rating"><i className="flaticon-star"></i><span>4.5</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="duration-box">
                                            <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                            <div className="text-box">
                                                <span>Duration</span>
                                                <p>8 Days - 7 Nights</p>
                                            </div>
                                        </div>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="package-block-one">
                            <div className="inner-box">
                                <div className="title-box">
                                    <div className="location"><i className="flaticon-location"></i><span>Paris, Rome</span></div>
                                    <h3><Link href="/">European City Explorer</Link></h3>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/resource/package-3.png" alt="Image" width={350} height={290} priority /></figure>
                                </div>
                                <div className="lower-content">
                                    <div className="price-rating">
                                        <div className="price"><span className="special-text">$1,899</span><span className="text">/ Traveler</span></div>
                                        <div className="rating"><i className="flaticon-star"></i><span>5.0</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="duration-box">
                                            <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                            <div className="text-box">
                                                <span>Duration</span>
                                                <p>9 Days - 8 Nights</p>
                                            </div>
                                        </div>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <div className="three-item-pagination dots-style-one"></div>
                </Swiper>
                <div className="lower-text centred">
                    <p>Discover more unforgettable journeys.</p>
                    <div className="link-box"><Link href="/"><span>View All Tours</span><i className="flaticon-arrow"></i></Link></div>
                </div>
            </div>
        </section>
    </>
  )
}
