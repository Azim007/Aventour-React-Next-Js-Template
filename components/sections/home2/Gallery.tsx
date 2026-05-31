'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Gallery_Section() {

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
    ];

  return (
    <>
        <section className="gallery-section">
            <div className="auto-container">
                <div className="sec-title">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Photo Highlights</span></div>
                    <h2>Moments and Memories</h2>
                    <p className="p_absolute r_0 b_7">Plan your journey to our most sought-after spots.</p>
                </div>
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
                    </div>
                </div>
                <div className="common-lower-text centred">
                    <p>Experience More Through Images.</p>
                    <div className="link-box"><Link href="/gallery"><span>More from Gallery</span><i className="flaticon-arrow"></i></Link></div>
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
