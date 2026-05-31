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
        { src: "/assets/images/news/news-7.jpg" },
        { src: "/assets/images/news/news-8.jpg" },
    ];

  return (
    <>
        <section className="news-style-three sec-pad">
            <div className="shape-box">
                <div className="shape-1 float-bob-x" style={{ backgroundImage: "url(/assets/images/shape/shape-41.png)" }}></div>
                <div className="shape-2" style={{ backgroundImage: "url(/assets/images/shape/shape-42.png)" }}></div>
                <div className="shape-3 float-bob-y" style={{ backgroundImage: "url(/assets/images/shape/shape-43.png)" }}></div>
            </div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Blog Post</span></div>
                    <h2>Latest From the Blog</h2>
                    <p className="mt_12">Travel planning has never been easier.</p>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-8 col-md-12 col-sm-12 news-column">
                        <div className="news-block-three">
                            <div className="row align-items-center">
                                <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-7.jpg" alt="Image" width={370} height={350} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12 content-column">
                                    <div className="content-box">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                        <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                        <ul className="post-info">  
                                            <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jun 28, 2025</span></li>
                                            <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                            <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>20 Cmts</span></li>
                                        </ul>
                                        <p>Discover affordable ways to enjoy luxury travel—from stylish stays...</p>
                                        <div className="link-box"><Link href="/blog-details"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="news-block-three">
                            <div className="row align-items-center">
                                <div className="col-lg-6 col-md-6 col-sm-12 content-column">
                                    <div className="content-box">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
                                        <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                        <ul className="post-info">  
                                            <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                            <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                            <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>13 Cmts</span></li>
                                        </ul>
                                        <p>Discover affordable ways to enjoy luxury travel—from stylish stays...</p>
                                        <div className="link-box"><Link href="/blog-details"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-8.jpg" alt="Image" width={370} height={350} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-12 col-sm-12 sidebar-column">
                        <div className="news-sidebar-content">
                            <div className="news-block-three">
                                <div className="category-box"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">  
                                        <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jun 10, 2025</span></li>
                                        <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Z.David</Link></li>
                                    </ul>
                                    <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                            <div className="news-block-three">
                                <div className="category-box"><i className="flaticon-calendar-1"></i><span>Luxury</span></div>
                                <h3><Link href="/blog-details">Wellness Retreats That’ll Reboot Your Soul</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">  
                                        <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>May 28, 2025</span></li>
                                        <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                    </ul>
                                    <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                            <div className="news-block-three">
                                <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                <h3><Link href="/blog-details">Travel Budgeting 101: Save Without Missing Out</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">  
                                        <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>May 14, 2025</span></li>
                                        <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                    </ul>
                                    <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="common-lower-text centred pt_10">
                    <p>Continue your adventure through our blog.</p>
                    <div className="link-box"><Link href="/blog-3"><span>All Blog Post</span><i className="flaticon-arrow"></i></Link></div>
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
