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
        el: '.six-item-pagination',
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
            slidesPerView: 6,
            spaceBetween: 30,
        },
    }
}

export default function Destinations_Section() {

  return (
    <>
        <section className="destinations-section pt_80 pb_110">
            <div className="shape-box">
                <div className="shape-1" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                <div className="shape-2 float-bob-x" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
            </div>
            <div className="outer-container pl_75 pr_75">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Recommended Countries</span></div>
                    <h2>Favorites for Every Explorer</h2>
                    <p className="mt_12">Plan your journey to our most sought-after spots.</p>
                </div>
                <Swiper {...swiperOptions} className="six-item-carousel">
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-1.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Thailand</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>25+ Tours - <span className="special-text">From $199</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-2.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>France</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>15+ Tours - <span className="special-text">From $299</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-3.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Egypt</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>30+ Tours - <span className="special-text">From $149</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-4.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Maldives</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>10+ Tours - <span className="special-text">From $479</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-5.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Brazil</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>05+ Tours - <span className="special-text">From $299</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-4.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Island</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>04+ Tours - <span className="special-text">From $599</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-1.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Thailand</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>25+ Tours - <span className="special-text">From $199</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-2.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>France</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>15+ Tours - <span className="special-text">From $299</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-3.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Egypt</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>30+ Tours - <span className="special-text">From $149</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-4.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Maldives</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>10+ Tours - <span className="special-text">From $479</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-5.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Brazil</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>05+ Tours - <span className="special-text">From $299</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="destinations-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/destinations-4.jpg" alt="Image" width={270} height={270} priority /></figure>
                                <div className="location"><i className="flaticon-location"></i><h3>Island</h3></div>
                            </div>
                            <div className="lower-content">
                                <p>04+ Tours - <span className="special-text">From $599</span></p>
                                <Link href="/"><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <div className="six-item-pagination dots-style-one"></div>
                </Swiper>
            </div>
        </section>
    </>
  )
}
