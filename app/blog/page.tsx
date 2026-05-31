'use client'
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

export default function Blog_Page_one() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/news/news-1.jpg" },
        { src: "/assets/images/news/news-2.jpg" },
        { src: "/assets/images/news/news-3.jpg" },
        { src: "/assets/images/news/news-10.jpg" },
        { src: "/assets/images/news/news-11.jpg" },
        { src: "/assets/images/news/news-12.jpg" },
        { src: "/assets/images/news/news-13.jpg" },
        { src: "/assets/images/news/news-14.jpg" },
        { src: "/assets/images/news/news-15.jpg" },
    ];

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Blog - Grid View 01" breadcrumbTitleTwo="Blog" breadcrumbTitleThree="Grid View 01">
                <section className="news-section sec-pad-3">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-1.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                    <div className="lower-content">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                        <h3><Link href="/blog-details">How to Travel Smart: Tips for First-time Travelers</Link></h3>
                                        <div className="lower-box">
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
                                            </ul>
                                            <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-2.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                    <div className="lower-content">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
                                        <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                        <div className="lower-box">
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 28, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                            </ul>
                                            <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-3.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                    <div className="lower-content">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                        <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                        <div className="lower-box">
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 10, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">David</Link></li>
                                            </ul>
                                            <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-10.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                    <div className="lower-content">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                        <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                        <div className="lower-box">
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 10, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">David</Link></li>
                                            </ul>
                                            <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-11.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                    <div className="lower-content">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                        <h3><Link href="/blog-details">How to Travel Smart: Tips for First-time Travelers</Link></h3>
                                        <div className="lower-box">
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
                                            </ul>
                                            <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-12.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(5); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                    <div className="lower-content">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
                                        <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                        <div className="lower-box">
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 28, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                            </ul>
                                            <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-13.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(6); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                    <div className="lower-content">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
                                        <h3><Link href="/blog-details">How to Travel in Style Without Breaking the Bank</Link></h3>
                                        <div className="lower-box">
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 28, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                            </ul>
                                            <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-14.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(7); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                    <div className="lower-content">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                        <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                        <div className="lower-box">
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jun 10, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">David</Link></li>
                                            </ul>
                                            <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                <div className="news-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/news/news-15.jpg" alt="Image" width={370} height={300} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(8); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                    <div className="lower-content">
                                        <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                        <h3><Link href="/blog-details">How to Travel Smart: Tips for First-time Travelers</Link></h3>
                                        <div className="lower-box">
                                            <ul className="post-info">  
                                                <li><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                                <li><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
                                            </ul>
                                            <div className="link"><Link href="/blog-details"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="pagination-wrapper pt_30">
                            <ul className="pagination">
                                <li><Link href="/blog" className="current">1</Link></li>
                                <li><Link href="/blog">2</Link></li>
                                <li><Link href="/blog">3</Link></li>
                            </ul>
                            <ul className="pagination">
                                <li><Link href="/blog"><Image src="/assets/images/icons/icon-63.png" alt="Image" width={12} height={18} priority /></Link></li>
                                <li><Link href="/blog"><Image src="/assets/images/icons/icon-64.png" alt="Image" width={12} height={18} priority /></Link></li>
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
