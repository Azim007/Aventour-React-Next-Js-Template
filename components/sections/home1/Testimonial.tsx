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

export default function Testimonial_Section() {

  return (
    <>
        <section className="testimonial-section bg-color-1">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-11.png)" }}></div>
            <figure className="bg-image p_absolute l_50 b_0"><Image src="/assets/images/resource/testimonial-4.png" alt="Image" width={692} height={681} priority /></figure>
            <div className="auto-container">
                <div className="sec-title">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Testimonials</span></div>
                    <h2>Stories From Travelers</h2>
                    <div className="link-box p_absolute r_0 b_3"><Link href="/"><span>All Testimonials</span><i className="flaticon-arrow"></i></Link></div>
                </div>
                <div className="testimonial-content">
                    <Swiper {...swiperOptions} className="three-item-carousel">
                        <SwiperSlide>
                            <div className="testimonial-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={30} height={23} priority /></div>
                                <p>This was hands down the best trip of my life! Everything was perfectly organized — from airport pickup to local guides. I felt safe, excited, and totally free.</p>
                                <div className="lower-box">
                                    <div className="rating-box"><span>4.6 out of 5</span><i className="flaticon-star"></i></div>
                                    <div className="clients-box">
                                        <figure className="clients-image"><Image src="/assets/images/resource/testimonial-1.png" alt="Image" width={50} height={50} priority /></figure>
                                        <div className="clients-info">
                                            <h4>Lucas Benjamin</h4>
                                            <span className="designation">Pasadena, CA</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={30} height={23} priority /></div>
                                <p>This was hands down the best trip of my life! Everything was perfectly organized — from airport pickup to local guides. I felt safe, excited, and totally free.</p>
                                <div className="lower-box">
                                    <div className="rating-box"><span>4.9 out of 5</span><i className="flaticon-star"></i></div>
                                    <div className="clients-box">
                                        <figure className="clients-image"><Image src="/assets/images/resource/testimonial-2.png" alt="Image" width={50} height={50} priority /></figure>
                                        <div className="clients-info">
                                            <h4>Jacob Lawrence</h4>
                                            <span className="designation">Melbourne, AU</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={30} height={23} priority /></div>
                                <p>Thanks to Aventour&apos;s, we discovered hidden gems and enjoyed every moment. Professional, friendly, and reliable, they made unforgettable.</p>
                                <div className="lower-box">
                                    <div className="rating-box"><span>5.0 out of 5</span><i className="flaticon-star"></i></div>
                                    <div className="clients-box">
                                        <figure className="clients-image"><Image src="/assets/images/resource/testimonial-3.png" alt="Image" width={50} height={50} priority /></figure>
                                        <div className="clients-info">
                                            <h4>Jaffer Ahmedt</h4>
                                            <span className="designation">Dubai, UAE</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={30} height={23} priority /></div>
                                <p>This was hands down the best trip of my life! Everything was perfectly organized — from airport pickup to local guides. I felt safe, excited, and totally free.</p>
                                <div className="lower-box">
                                    <div className="rating-box"><span>4.6 out of 5</span><i className="flaticon-star"></i></div>
                                    <div className="clients-box">
                                        <figure className="clients-image"><Image src="/assets/images/resource/testimonial-1.png" alt="Image" width={50} height={50} priority /></figure>
                                        <div className="clients-info">
                                            <h4>Lucas Benjamin</h4>
                                            <span className="designation">Pasadena, CA</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={30} height={23} priority /></div>
                                <p>This was hands down the best trip of my life! Everything was perfectly organized — from airport pickup to local guides. I felt safe, excited, and totally free.</p>
                                <div className="lower-box">
                                    <div className="rating-box"><span>4.9 out of 5</span><i className="flaticon-star"></i></div>
                                    <div className="clients-box">
                                        <figure className="clients-image"><Image src="/assets/images/resource/testimonial-2.png" alt="Image" width={50} height={50} priority /></figure>
                                        <div className="clients-info">
                                            <h4>Jacob Lawrence</h4>
                                            <span className="designation">Melbourne, AU</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={30} height={23} priority /></div>
                                <p>Thanks to Aventour&apos;s, we discovered hidden gems and enjoyed every moment. Professional, friendly, and reliable, they made unforgettable.</p>
                                <div className="lower-box">
                                    <div className="rating-box"><span>5.0 out of 5</span><i className="flaticon-star"></i></div>
                                    <div className="clients-box">
                                        <figure className="clients-image"><Image src="/assets/images/resource/testimonial-3.png" alt="Image" width={50} height={50} priority /></figure>
                                        <div className="clients-info">
                                            <h4>Jaffer Ahmedt</h4>
                                            <span className="designation">Dubai, UAE</span>
                                        </div>
                                    </div>
                                </div>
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
