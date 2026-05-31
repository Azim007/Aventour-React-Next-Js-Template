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
        el: '.single-column-pagination',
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
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1920: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
    }
}

export default function Travel_Section_Two() {

  return (
    <>
        <section className="travel-style-two">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/travel-bg.jpg)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Traveler Favorites</span></div>
                    <h2>Top Picks by Travelers</h2>
                    <p className="mt_12">Plan your journey to our most sought-after spots.</p>
                </div>
                <Swiper {...swiperOptions} className="theme_carousel testimonial-carousel">
                    <SwiperSlide>
                        <div className="row clearfix">
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-5.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">Sunset & Spice Retreat</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$849</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Beaches</li>
                                                    <li>|</li>
                                                    <li>Resorts</li>
                                                    <li>|</li>
                                                    <li>Sunset cruises...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Nepal</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-6.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">Himalayan Adventure Trail</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.5</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,120</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>8 D - 7 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Everest view trek</li>
                                                    <li>|</li>
                                                    <li>Monasteries...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Paris, Rome</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-7.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">European City Explorer</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>5.0</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,899</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>9 D - 8 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Eiffel Tower</li>
                                                    <li>|</li>
                                                    <li>Colosseum</li>
                                                    <li>|</li>
                                                    <li>The Louvre...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Kenya & Tanzania</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-8.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">African Safari Escape</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$2,450</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Big Five game drives</li>
                                                    <li>|</li>
                                                    <li>Maasai village...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="row clearfix">
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-5.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">Sunset & Spice Retreat</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$849</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Beaches</li>
                                                    <li>|</li>
                                                    <li>Resorts</li>
                                                    <li>|</li>
                                                    <li>Sunset cruises...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Nepal</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-6.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">Himalayan Adventure Trail</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.5</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,120</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>8 D - 7 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Everest view trek</li>
                                                    <li>|</li>
                                                    <li>Monasteries...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Paris, Rome</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-7.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">European City Explorer</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>5.0</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,899</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>9 D - 8 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Eiffel Tower</li>
                                                    <li>|</li>
                                                    <li>Colosseum</li>
                                                    <li>|</li>
                                                    <li>The Louvre...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Kenya & Tanzania</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-8.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">African Safari Escape</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$2,450</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Big Five game drives</li>
                                                    <li>|</li>
                                                    <li>Maasai village...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="row clearfix">
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-5.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">Sunset & Spice Retreat</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$849</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Beaches</li>
                                                    <li>|</li>
                                                    <li>Resorts</li>
                                                    <li>|</li>
                                                    <li>Sunset cruises...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Nepal</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-6.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">Himalayan Adventure Trail</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.5</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,120</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>8 D - 7 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Everest view trek</li>
                                                    <li>|</li>
                                                    <li>Monasteries...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Paris, Rome</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-7.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">European City Explorer</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>5.0</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,899</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>9 D - 8 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Eiffel Tower</li>
                                                    <li>|</li>
                                                    <li>Colosseum</li>
                                                    <li>|</li>
                                                    <li>The Louvre...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Kenya & Tanzania</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-8.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/index-2">African Safari Escape</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$2,450</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Big Five game drives</li>
                                                    <li>|</li>
                                                    <li>Maasai village...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
                <div className="lower-box">
                    <div className="common-lower-text centred">
                        <p>From City Lights to Remote Sights.</p>
                        <div className="link-box light"><Link href="/destination-1"><span>All Destinations</span><i className="flaticon-arrow"></i></Link></div>
                    </div>
                    <div className="dots-style-one single-column-pagination"></div>
                </div>
            </div>
        </section>
    </>
  )
}
