'use client'
import Image from "next/image";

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
            slidesPerView: 2,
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

export default function Testimonial_Section() {

  return (
    <>
        <section className="testimonial-style-three">
            <div className="outer-container bg-color-1">
                <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/testimonial-bg.jpg)" }}></div>
                <div className="auto-container">
                    <div className="sec-title centred z_2">
                        <div className="sub-title"><i className="flaticon-parachuting"></i><span>Testimonials</span></div>
                        <h2>Stories From Travelers</h2>
                        <p className="mt_12">Guiding you to unforgettable experiences across the world.</p>
                    </div>
                    <Swiper {...swiperOptions} className="three-item-carousel">
                        <SwiperSlide>
                            <div className="testimonial-block-three">
                                <figure className="image-box"><Image src="/assets/images/resource/testimonial-8.png" alt="Image" width={80} height={80} priority /></figure>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-58.png" alt="Icon" width={30} height={23} priority /></div>
                                <h4>Lucas Benjamin</h4>
                                <span className="designation">Pasadena, CA</span>
                                <p>This was hands down the best trip of
                                my life! Everything was` perfectly
                                organized — from airport pickup to
                                local guides. I felt safe, excited, and
                                totally free.</p>
                                <div className="rating-box"><span>Rated: 4.6 out of 5</span><i className="flaticon-star"></i></div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-three">
                                <figure className="image-box"><Image src="/assets/images/resource/testimonial-9.png" alt="Image" width={80} height={80} priority /></figure>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-58.png" alt="Icon" width={30} height={23} priority /></div>
                                <h4>Jacob Lawrence</h4>
                                <span className="designation">Melbourne, AU</span>
                                <p>Exploring Europe with Aventour was
                                easy, thrilling, and seamless. Every
                                guide was friendly, helpful, and deeply
                                knowledgeable. Truly a trip worth
                                remembering.</p>
                                <div className="rating-box"><span>Rated: 4.9 out of 5</span><i className="flaticon-star"></i></div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-three">
                                <figure className="image-box"><Image src="/assets/images/resource/testimonial-10.png" alt="Image" width={80} height={80} priority /></figure>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-58.png" alt="Icon" width={30} height={23} priority /></div>
                                <h4>Jaffer Ahmedt</h4>
                                <span className="designation">Dubai, UAE</span>
                                <p>Thanks to Aventour&apos;s expert planning,
                                we discovered hidden gems and
                                enjoyed every moment. Professional,
                                friendly, and reliable, they made our
                                journey unforgettable.</p>
                                <div className="rating-box"><span>Rated: 5.0 out of 5</span><i className="flaticon-star"></i></div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-three">
                                <figure className="image-box"><Image src="/assets/images/resource/testimonial-8.png" alt="Image" width={80} height={80} priority /></figure>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-58.png" alt="Icon" width={30} height={23} priority /></div>
                                <h4>Lucas Benjamin</h4>
                                <span className="designation">Pasadena, CA</span>
                                <p>This was hands down the best trip of
                                my life! Everything was` perfectly
                                organized — from airport pickup to
                                local guides. I felt safe, excited, and
                                totally free.</p>
                                <div className="rating-box"><span>Rated: 4.6 out of 5</span><i className="flaticon-star"></i></div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-three">
                                <figure className="image-box"><Image src="/assets/images/resource/testimonial-9.png" alt="Image" width={80} height={80} priority /></figure>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-58.png" alt="Icon" width={30} height={23} priority /></div>
                                <h4>Jacob Lawrence</h4>
                                <span className="designation">Melbourne, AU</span>
                                <p>Exploring Europe with Aventour was
                                easy, thrilling, and seamless. Every
                                guide was friendly, helpful, and deeply
                                knowledgeable. Truly a trip worth
                                remembering.</p>
                                <div className="rating-box"><span>Rated: 4.9 out of 5</span><i className="flaticon-star"></i></div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-three">
                                <figure className="image-box"><Image src="/assets/images/resource/testimonial-10.png" alt="Image" width={80} height={80} priority /></figure>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-58.png" alt="Icon" width={30} height={23} priority /></div>
                                <h4>Jaffer Ahmedt</h4>
                                <span className="designation">Dubai, UAE</span>
                                <p>Thanks to Aventour&apos;s expert planning,
                                we discovered hidden gems and
                                enjoyed every moment. Professional,
                                friendly, and reliable, they made our
                                journey unforgettable.</p>
                                <div className="rating-box"><span>Rated: 5.0 out of 5</span><i className="flaticon-star"></i></div>
                            </div>
                        </SwiperSlide>
                        <div className="three-item-pagination dots-style-one"></div>
                    </Swiper>
                </div>
            </div>
        </section>
    </>
  )
}
