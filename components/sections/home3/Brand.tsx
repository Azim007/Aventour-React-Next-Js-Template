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
            slidesPerView: 2,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1400: {
            slidesPerView: 6,
            spaceBetween: 30,
        },
        1920: {
            slidesPerView: 8,
            spaceBetween: 30,
        },
    }
}

export default function Brand_Section() {

  return (
    <>
        <section className="brand-section centred sec-pad bg-color-1">
            <div className="shape float-bob-y" style={{ backgroundImage: "url(/assets/images/shape/shape-44.png)" }}></div>
            <div className="outer-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Trusted Partners</span></div>
                    <h2>Travel Made Better Together</h2>
                    <p className="mt_12">Travel planning has never been easier.</p>
                </div>
                <Swiper {...swiperOptions} className="brand-carousel">
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-1.png" alt="Image" width={119} height={80} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-2.png" alt="Image" width={134} height={80} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-3.png" alt="Image" width={122} height={80} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-4.png" alt="Image" width={129} height={70} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-5.png" alt="Image" width={98} height={83} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-6.png" alt="Image" width={130} height={82} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-7.png" alt="Image" width={165} height={175} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-8.png" alt="Image" width={137} height={87} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-1.png" alt="Image" width={119} height={80} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-2.png" alt="Image" width={134} height={80} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-3.png" alt="Image" width={122} height={80} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-4.png" alt="Image" width={129} height={70} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-5.png" alt="Image" width={98} height={83} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-6.png" alt="Image" width={130} height={82} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-7.png" alt="Image" width={165} height={175} priority /></figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-image"><Image src="/assets/images/clients/clients-8.png" alt="Image" width={137} height={87} priority /></figure>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    </>
  )
}
