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

export default function Testimonial_Section() {

  return (
    <>
        <section className="testimonial-style-two">
            <div className="outer-container p_relative sec-pad">
                <div className="shape-box">
                    <div className="shape-1" style={{ backgroundImage: "url(/assets/images/shape/shape-52.png)" }}></div>
                    <div className="shape-2 float-bob-y" style={{ backgroundImage: "url(/assets/images/shape/shape-53.png)" }}></div>
                </div>
                <div className="sec-title centred pl_15 pr_15">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Testimonials</span></div>
                    <h2>Stories From Travelers</h2>
                    <p className="mt_12">Guiding you to unforgettable experiences across the world.</p>
                </div>
                <Swiper {...swiperOptions} className="single-item-carousel">
                    <SwiperSlide>
                        <div className="testimonial-block-two">
                            <div className="testimonial-image">
                                <figure className="image image-1"><Image src="/assets/images/resource/testimonial-5.png" alt="Image" width={170} height={170} priority /></figure>
                                <figure className="image image-2"><Image src="/assets/images/resource/testimonial-6.png" alt="Image" width={170} height={170} priority /></figure>
                                <figure className="image image-3"><Image src="/assets/images/resource/testimonial-7.png" alt="Image" width={170} height={170} priority /></figure>
                            </div>
                            <div className="icon-box"><Image src="/assets/images/icons/icon-38.png" alt="Icon" width={98} height={50} priority /></div>
                            <h4>Lucas Benjamin, <span>Pasadena, CA</span></h4>
                            <p>This was hands down the best trip of my life! Everything was
                            perfectly organized — fromairport pickup to local guides. 
                            I felt safe, excited, and totally free.</p>
                            <div className="rating"><span>4.6 out of 5</span><i className="flaticon-star"></i></div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-two">
                            <div className="testimonial-image">
                                <figure className="image image-1"><Image src="/assets/images/resource/testimonial-6.png" alt="Image" width={170} height={170} priority /></figure>
                                <figure className="image image-2"><Image src="/assets/images/resource/testimonial-5.png" alt="Image" width={170} height={170} priority /></figure>
                                <figure className="image image-3"><Image src="/assets/images/resource/testimonial-7.png" alt="Image" width={170} height={170} priority /></figure>
                            </div>
                            <div className="icon-box"><Image src="/assets/images/icons/icon-38.png" alt="Icon" width={98} height={50} priority /></div>
                            <h4>Jacob Lawrence, <span>Melbourne, AU</span></h4>
                            <p>This was hands down the best trip of my life! Everything vas perfectly organized from airport pickup to local guides. I felt safe, excited, and totally free.</p>
                            <div className="rating"><span>4.6 out of 5</span><i className="flaticon-star"></i></div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-two">
                            <div className="testimonial-image">
                                <figure className="image image-1"><Image src="/assets/images/resource/testimonial-5.png" alt="Image" width={170} height={170} priority /></figure>
                                <figure className="image image-2"><Image src="/assets/images/resource/testimonial-7.png" alt="Image" width={170} height={170} priority /></figure>
                                <figure className="image image-3"><Image src="/assets/images/resource/testimonial-6.png" alt="Image" width={170} height={170} priority /></figure>
                            </div>
                            <div className="icon-box"><Image src="/assets/images/icons/icon-38.png" alt="Icon" width={98} height={50} priority /></div>
                            <h4>Jaffer Ahmedt, <span>Dubai, UAE</span></h4>
                            <p>Thanks to Aventour&apos;s, we discovered hidden gems and enjoyed every moment. Professional, friendly, and reliable, they made unforgettable.</p>
                            <div className="rating"><span>4.6 out of 5</span><i className="flaticon-star"></i></div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    </>
  )
}
