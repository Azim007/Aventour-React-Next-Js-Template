"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Popular_Section() {

    const [activeIndex, setActiveIndex] = useState(1);

  return (
    <>
        <section className="popular-section">
            <div className="outer-container">
                <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-16.png)" }}></div>
                <div className="auto-container">
                    <div className="sec-title">
                        <div className="sub-title"><i className="flaticon-parachuting"></i><span>Popular Countries</span></div>
                        <h2>Popular Places to Discover</h2>
                        <p className="p_absolute r_0 b_4">Plan your journey to our most sought-after spots.</p>
                    </div>
                    <div className="inner-container">
                        <div className={`popular-block-one moving-item ${activeIndex === 1 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(1)}>
                            <figure className="image-box"><Image src="/assets/images/resource/popular-1.jpg" alt="Image" width={370} height={570} priority /></figure>
                            <div className="content-box">
                                <span className="text">10+ Places</span>
                                <div className="link"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                <div className="text-box">
                                    <h3 className="short-title">Th</h3>
                                    <h3><Link href="/index-2">Thailand</Link></h3>
                                    <span className="special-text">Starts From $199</span>
                                </div>
                            </div>
                        </div>
                        <div className={`popular-block-one moving-item ${activeIndex === 2 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(2)}>
                            <figure className="image-box"><Image src="/assets/images/resource/popular-2.jpg" alt="Image" width={370} height={570} priority /></figure>
                            <div className="content-box">
                                <span className="text">08+ Places</span>
                                <div className="link"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                <div className="text-box">
                                    <h3 className="short-title">Fr</h3>
                                    <h3><Link href="/index-2">France</Link></h3>
                                    <span className="special-text">Starts From $299</span>
                                </div>
                            </div>
                        </div>
                        <div className={`popular-block-one moving-item ${activeIndex === 3 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(3)}>
                            <figure className="image-box"><Image src="/assets/images/resource/popular-3.jpg" alt="Image" width={370} height={570} priority /></figure>
                            <div className="content-box">
                                <span className="text">05+ Places</span>
                                <div className="link"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                <div className="text-box">
                                    <h3 className="short-title">En</h3>
                                    <h3><Link href="/index-2">England</Link></h3>
                                    <span className="special-text">Starts From $499</span>
                                </div>
                            </div>
                        </div>
                        <div className={`popular-block-one moving-item ${activeIndex === 4 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(4)}>
                            <figure className="image-box"><Image src="/assets/images/resource/popular-4.jpg" alt="Image" width={370} height={570} priority /></figure>
                            <div className="content-box">
                                <span className="text">12+ Places</span>
                                <div className="link"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                <div className="text-box">
                                    <h3 className="short-title">Ma</h3>
                                    <h3><Link href="/index-2">Maldives</Link></h3>
                                    <span className="special-text">Starts From $299</span>
                                </div>
                            </div>
                        </div>
                        <div className={`popular-block-one moving-item ${activeIndex === 5 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(5)}>
                            <figure className="image-box"><Image src="/assets/images/resource/popular-5.jpg" alt="Image" width={370} height={570} priority /></figure>
                            <div className="content-box">
                                <span className="text">06+ Places</span>
                                <div className="link"><Link href="/index-2"><i className="flaticon-arrow"></i></Link></div>
                                <div className="text-box">
                                    <h3 className="short-title">Br</h3>
                                    <h3><Link href="/index-2">Brazil</Link></h3>
                                    <span className="special-text">Starts From $599</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="common-lower-text centred">
                        <p>From City Lights to Remote Sights.</p>
                        <div className="link-box"><Link href="/destination-1"><span>All Destinations</span><i className="flaticon-arrow"></i></Link></div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
