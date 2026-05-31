'use client'
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Gallery_Page() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/gallery/gallery-1.jpg" },
        { src: "/assets/images/gallery/gallery-2.jpg" },
        { src: "/assets/images/gallery/gallery-3.jpg" },
        { src: "/assets/images/gallery/gallery-4.jpg" },
        { src: "/assets/images/gallery/gallery-5.jpg" },
        { src: "/assets/images/gallery/gallery-6.jpg" },
        { src: "/assets/images/gallery/gallery-11.jpg" },
        { src: "/assets/images/gallery/gallery-12.jpg" },
        { src: "/assets/images/gallery/gallery-13.jpg" },
        { src: "/assets/images/gallery/gallery-14.jpg" },
        { src: "/assets/images/gallery/gallery-15.jpg" },
        { src: "/assets/images/gallery/gallery-16.jpg" },
        { src: "/assets/images/gallery/gallery-17.jpg" },
    ];
    
    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Gallery 01" breadcrumbTitleTwo="About" breadcrumbTitleThree="Gallery 01">
                <section className="gallery-section sec-pad-3">
                    <div className="auto-container">
                        <div className="sortable-masonry">
                            <div className="items-container row clearfix">
                                <div className="col-lg-6 col-md-12 col-sm-12 big-column">
                                    <div className="row clearfix">
                                        <div className="col-lg-12 col-md-12 col-sm-12 gallery-block">
                                            <div className="gallery-block-one">
                                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-1.jpg" alt="Image" width={570} height={500} priority /></figure>
                                                <div className="view-btn"><Link onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 gallery-block">
                                            <div className="row clearfix">
                                                <div className="col-lg-6 col-md-6 col-sm-12 gallery-block">
                                                    <div className="gallery-block-one">
                                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-2.jpg" alt="Image" width={270} height={270} priority /></figure>
                                                        <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-sm-12 gallery-block">
                                                    <div className="gallery-block-one">
                                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-3.jpg" alt="Image" width={270} height={270} priority /></figure>
                                                        <div className="view-btn"><Link onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-12 col-sm-12 big-column">
                                    <div className="row clearfix">
                                        <div className="col-lg-12 col-md-12 col-sm-12 gallery-block">
                                            <div className="row clearfix">
                                                <div className="col-lg-6 col-md-6 col-sm-12 gallery-block">
                                                    <div className="gallery-block-one">
                                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-4.jpg" alt="Image" width={270} height={270} priority /></figure>
                                                        <div className="view-btn"><Link onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-sm-12 gallery-block">
                                                    <div className="gallery-block-one">
                                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-5.jpg" alt="Image" width={270} height={270} priority /></figure>
                                                        <div className="view-btn"><Link onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 gallery-block">
                                            <div className="gallery-block-one">
                                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-6.jpg" alt="Image" width={570} height={500} priority /></figure>
                                                <div className="view-btn"><Link onClick={() => { setIndex(5); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6 col-sm-12 gallery-block masonry-item small-column all">
                                    <div className="gallery-block-one">
                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-11.jpg" alt="Image" width={270} height={500} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(6); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12 gallery-block masonry-item small-column all">
                                    <div className="gallery-block-one">
                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-12.jpg" alt="Image" width={570} height={500} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(7); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6 col-sm-12 gallery-block masonry-item small-column all">
                                    <div className="gallery-block-one">
                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-13.jpg" alt="Image" width={270} height={500} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(8); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6 col-sm-12 gallery-block masonry-item small-column all">
                                    <div className="gallery-block-one">
                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-14.jpg" alt="Image" width={270} height={270} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(9); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6 col-sm-12 gallery-block masonry-item small-column all">
                                    <div className="gallery-block-one">
                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-15.jpg" alt="Image" width={270} height={270} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(10); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6 col-sm-12 gallery-block masonry-item small-column all">
                                    <div className="gallery-block-one">
                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-16.jpg" alt="Image" width={270} height={270} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(11); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6 col-sm-12 gallery-block masonry-item small-column all">
                                    <div className="gallery-block-one">
                                        <figure className="image-box"><Image src="/assets/images/gallery/gallery-17.jpg" alt="Image" width={270} height={270} priority /></figure>
                                        <div className="view-btn"><Link onClick={() => { setIndex(12); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="more-btn centred pt_30">
                                <Link href="/gallery" className="theme-btn"><span>Load More</span><i className="flaticon-arrow"></i></Link>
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
