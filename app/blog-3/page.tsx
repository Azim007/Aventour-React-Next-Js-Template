'use client'
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

export default function Blog_Page_Three() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/news/news-7.jpg" },
        { src: "/assets/images/news/news-8.jpg" },
        { src: "/assets/images/news/news-22.jpg" },
        { src: "/assets/images/news/news-23.jpg" },
        { src: "/assets/images/news/news-24.jpg" },
        { src: "/assets/images/news/news-25.jpg" },
        { src: "/assets/images/news/news-26.jpg" },
        { src: "/assets/images/news/news-27.jpg" },
    ];

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Blog - List View" breadcrumbTitleTwo="Blog" breadcrumbTitleThree="List View">
                <section className="sidebar-page-container p_relative sec-pad-3">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                                <div className="blog-list-content">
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
                                                        <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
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
                                    <div className="news-block-three">
                                        <div className="row align-items-center">
                                            <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                                <div className="image-box">
                                                    <figure className="image"><Image src="/assets/images/news/news-22.jpg" alt="Image" width={370} height={350} priority /></figure>
                                                    <div className="view-btn"><Link onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 content-column">
                                                <div className="content-box">
                                                    <div className="category-box"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                                    <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                                    <ul className="post-info">  
                                                        <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jun 10, 2025</span></li>
                                                        <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                                        <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>12 Cmts</span></li>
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
                                                    <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                                    <h3><Link href="/blog-details">How to Travel Smart: Tips for First-time Travelers</Link></h3>
                                                    <ul className="post-info">  
                                                        <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                                        <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
                                                        <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>27 Cmts</span></li>
                                                    </ul>
                                                    <p>Make your first trip stress-free with smart travel tips—covering planning...</p>
                                                    <div className="link-box"><Link href="/blog-details"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                                <div className="image-box">
                                                    <figure className="image"><Image src="/assets/images/news/news-23.jpg" alt="Image" width={370} height={350} priority /></figure>
                                                    <div className="view-btn"><Link onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="news-block-three">
                                        <div className="row align-items-center">
                                            <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                                <div className="image-box">
                                                    <figure className="image"><Image src="/assets/images/news/news-24.jpg" alt="Image" width={370} height={350} priority /></figure>
                                                    <div className="view-btn"><Link onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 content-column">
                                                <div className="content-box">
                                                    <div className="category-box"><i className="flaticon-calendar-1"></i><span>Private Travel</span></div>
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
                                                    <div className="category-box"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                                    <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                                    <ul className="post-info">  
                                                        <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jun 10, 2025</span></li>
                                                        <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Z.James</Link></li>
                                                        <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>13 Cmts</span></li>
                                                    </ul>
                                                    <p>Discover affordable ways to enjoy luxury travel—from stylish stays...</p>
                                                    <div className="link-box"><Link href="/blog-details"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                                <div className="image-box">
                                                    <figure className="image"><Image src="/assets/images/news/news-25.jpg" alt="Image" width={370} height={350} priority /></figure>
                                                    <div className="view-btn"><Link onClick={() => { setIndex(5); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="news-block-three">
                                        <div className="row align-items-center">
                                            <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                                <div className="image-box">
                                                    <figure className="image"><Image src="/assets/images/news/news-26.jpg" alt="Image" width={370} height={350} priority /></figure>
                                                    <div className="view-btn"><Link onClick={() => { setIndex(6); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 content-column">
                                                <div className="content-box">
                                                    <div className="category-box"><i className="flaticon-calendar-1"></i><span>Agency News</span></div>
                                                    <h3><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h3>
                                                    <ul className="post-info">  
                                                        <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jun 10, 2025</span></li>
                                                        <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">Admin</Link></li>
                                                        <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>06 Cmts</span></li>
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
                                                    <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                                                    <h3><Link href="/blog-details">How to Travel Smart: Tips for First-time Travelers</Link></h3>
                                                    <ul className="post-info">  
                                                        <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                                        <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
                                                        <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>13 Cmts</span></li>
                                                    </ul>
                                                    <p>Make your first trip stress-free with smart travel tips—covering planning...</p>
                                                    <div className="link-box"><Link href="/blog-details"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                                <div className="image-box">
                                                    <figure className="image"><Image src="/assets/images/news/news-27.jpg" alt="Image" width={370} height={350} priority /></figure>
                                                    <div className="view-btn"><Link onClick={() => { setIndex(7); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                                <aside className="blog-sidebar ml_20">
                                    <div className="sidebar-widget search-widget">
                                        <div className="widget-title">
                                            <h3>Search</h3>
                                        </div>
                                        <div className="search-inner">
                                            <form action="/blog-3" method="post">
                                                <div className="form-group">
                                                    <input type="search" name="search-field" placeholder="keyword" required />
                                                    <button type="submit"><i className="flaticon-zoom"></i></button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget author-widget">
                                        <div className="widget-title">
                                            <h3>About Author</h3>
                                        </div>
                                        <div className="widget-content centred pt_10">
                                            <figure className="author-image"><Image src="/assets/images/news/author-1.jpg" alt="Image" width={150} height={150} priority /></figure>
                                            <h4>M.Hassan, <span>Travel Writer</span></h4>
                                            <p> Sharing travel tales from around the globe, with heart.</p>
                                            <ul className="social-links">
                                                <li><Link href="/blog-3"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                                                <li><Link href="/blog-3"><i className="flaticon-twitter"></i></Link></li>
                                                <li><Link href="/blog-3"><i className="flaticon-instagram-logo"></i></Link></li>
                                                <li><Link href="/blog-3"><i className="flaticon-youtube"></i></Link></li>
                                            </ul>
                                            <div className="link-box"><Link href="/blog-3"><span>Read My All Post</span><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget category-widget">
                                        <div className="widget-title">
                                            <h3>Categories</h3>
                                        </div>
                                        <div className="widget-content">
                                            <ul className="category-list clearfix">
                                                <li><Link href="/blog-details"><span>Agency News</span><span>10</span></Link></li>
                                                <li><Link href="/blog-details"><span>Day Trips</span><span>2</span></Link></li>
                                                <li><Link href="/blog-details"><span>Destinations</span><span>6</span></Link></li>
                                                <li><Link href="/blog-details"><span>Private Travel</span><span>14</span></Link></li>
                                                <li><Link href="/blog-details"><span>Travel Guides</span><span>8</span></Link></li>
                                                <li><Link href="/blog-details"><span>Travel Tips</span><span>5</span></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget post-widget">
                                        <div className="widget-title">
                                            <h3>Popular Post</h3>
                                        </div>
                                        <div className="post-inner">
                                            <article className="post">
                                                <figure className="image-box"><Image src="/assets/images/resource/post-1.jpg" alt="Image" width={80} height={80} priority /></figure>
                                                <div className="inner">
                                                    <h4><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h4>
                                                    <div className="post-date"><i className="flaticon-calendar-1"></i><span>Jun 10, 2025</span></div>
                                                </div>
                                            </article>
                                            <article className="post">
                                                <figure className="image-box"><Image src="/assets/images/resource/post-2.jpg" alt="Image" width={80} height={80} priority /></figure>
                                                <div className="inner">
                                                    <h4><Link href="/blog-details">Travel Budgeting 101: Save Without Missing Out</Link></h4>
                                                    <div className="post-date"><i className="flaticon-calendar-1"></i><span>May 14, 2025</span></div>
                                                </div>
                                            </article>
                                            <article className="post">
                                                <figure className="image-box"><Image src="/assets/images/resource/post-3.jpg" alt="Image" width={80} height={80} priority /></figure>
                                                <div className="inner">
                                                    <h4><Link href="/blog-details">Wellness Retreats That&apos;ll Reboot Your Soul</Link></h4>
                                                    <div className="post-date"><i className="flaticon-calendar-1"></i><span>May 10, 2025</span></div>
                                                </div>
                                            </article>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget tags-widget">
                                        <div className="widget-title">
                                            <h3>Popular Tags</h3>
                                        </div>
                                        <div className="widget-content">
                                            <ul className="tags-list clearfix">
                                                <li><Link href="/blog-details">Budget</Link></li>
                                                <li><Link href="/blog-details">Deals</Link></li>
                                                <li><Link href="/blog-details">Guide</Link></li>
                                                <li><Link href="/blog-details">Insurance</Link></li>
                                                <li><Link href="/blog-details">Package</Link></li>
                                                <li><Link href="/blog-details">Places</Link></li>
                                                <li><Link href="/blog-details">Review</Link></li>
                                                <li><Link href="/blog-details">Solo Travel</Link></li>
                                                <li><Link href="/blog-details">Tips</Link></li>
                                                <li><Link href="/blog-details">Travel Diaries</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </aside>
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
                <Award_Section/>
            </Layout>
        </div>
    )
}
