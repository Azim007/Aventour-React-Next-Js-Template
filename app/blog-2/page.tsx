'use client'
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

export default function Blog_Page_Two() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/news/news-4.jpg" },
        { src: "/assets/images/news/news-5.jpg" },
        { src: "/assets/images/news/news-6.jpg" },
        { src: "/assets/images/news/news-16.jpg" },
        { src: "/assets/images/news/news-17.jpg" },
        { src: "/assets/images/news/news-18.jpg" },
        { src: "/assets/images/news/news-19.jpg" },
        { src: "/assets/images/news/news-20.jpg" },
        { src: "/assets/images/news/news-21.jpg" },
    ];

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Blog - Grid View 02" breadcrumbTitleTwo="Blog" breadcrumbTitleThree="Grid View 02">
                <section className="news-section sec-pad-3">
                    <div className="auto-container">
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
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-two">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-16.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="calendar-box">
                                            <h3>10</h3>
                                            <span>Jun&apos;25</span>
                                        </div>
                                        <div className="view-btn"><Link onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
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
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-two">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-17.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="calendar-box">
                                            <h3>14</h3>
                                            <span>Jul&apos;25</span>
                                        </div>
                                        <div className="view-btn"><Link onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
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
                                        <figure className="image"><Image src="/assets/images/news/news-18.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="calendar-box">
                                            <h3>28</h3>
                                            <span>Jun&apos;25</span>
                                        </div>
                                        <div className="view-btn"><Link onClick={() => { setIndex(5); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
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
                                        <figure className="image"><Image src="/assets/images/news/news-19.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="calendar-box">
                                            <h3>28</h3>
                                            <span>Jun&apos;25</span>
                                        </div>
                                        <div className="view-btn"><Link onClick={() => { setIndex(6); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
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
                                        <figure className="image"><Image src="/assets/images/news/news-20.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="calendar-box">
                                            <h3>10</h3>
                                            <span>Jun&apos;25</span>
                                        </div>
                                        <div className="view-btn"><Link onClick={() => { setIndex(7); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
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
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-two">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-21.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="calendar-box">
                                            <h3>14</h3>
                                            <span>Jul&apos;25</span>
                                        </div>
                                        <div className="view-btn"><Link onClick={() => { setIndex(8); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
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
                        </div>
                        <div className="pagination-wrapper pt_30">
                            <ul className="pagination">
                                <li><Link href="/blog-2" className="current">1</Link></li>
                                <li><Link href="/blog-2">2</Link></li>
                                <li><Link href="/blog-2">3</Link></li>
                            </ul>
                            <ul className="pagination">
                                <li><Link href="/blog-2"><Image src="/assets/images/icons/icon-63.png" alt="Image" width={12} height={18} priority /></Link></li>
                                <li><Link href="/blog-2"><Image src="/assets/images/icons/icon-64.png" alt="Image" width={12} height={18} priority /></Link></li>
                            </ul>
                        </div>
                    </div>
                    <Lightbox
                    open={open}
                    index={index}
                    close={() => setOpen(false)}
                    slides={slides}
                    />
                </section>
                <Award_Section/>
            </Layout>
        </div>
    )
}
