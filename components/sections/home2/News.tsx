'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function News_Section() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/news/news-4.jpg" },
        { src: "/assets/images/news/news-5.jpg" },
        { src: "/assets/images/news/news-6.jpg" },
    ];

  return (
    <>
        <section className="news-style-two sec-pad">
            <div className="shape-box">
                <div className="shape-1 float-bob-y" style={{ backgroundImage: "url(/assets/images//shape/shape-20.png)" }}></div>
                <div className="shape-2 float-bob-x" style={{ backgroundImage: "url(/assets/images//shape/shape-21.png)" }}></div>
            </div>
            <div className="auto-container">
                <div className="sec-title">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Blog Post</span></div>
                    <h2>Latest From the Blog</h2>
                    <div className="link-box p_absolute r_0 b_7"><Link href="/blog"><span>All Blog Post</span><i className="flaticon-arrow"></i></Link></div>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                        <div className="news-block-two">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-4.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="calendar-box">
                                    <h3>14</h3>
                                    <span>Jul&apos;25</span>
                                </div>
                                <div className="view-btn"><Link onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/blog-details">How to Travel Smart: Tips for First time Travelers</Link></h3>
                                <div className="lower-box">
                                    <div className="link-btn"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                    <div className="category"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                        <div className="news-block-two">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-5.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="calendar-box">
                                    <h3>28</h3>
                                    <span>Jun&apos;25</span>
                                </div>
                                <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                <div className="lower-box">
                                    <div className="link-btn"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                    <div className="category"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                        <div className="news-block-two">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-6.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="calendar-box">
                                    <h3>10</h3>
                                    <span>Jun&apos;25</span>
                                </div>
                                <div className="view-btn"><Link onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                <div className="lower-box">
                                    <div className="link-btn"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                    <div className="category"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Lightbox
            open={open}
            index={index}
            close={() => setOpen(false)}
            slides={slides}
            />
        </section>
    </>
  )
}
