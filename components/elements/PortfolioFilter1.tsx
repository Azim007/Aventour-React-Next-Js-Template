"use client";

import Link from "next/link";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Isotope from "isotope-layout";
import { useEffect, useRef, useState, useCallback } from "react";

interface PortfolioFilterProps {
  defaultFilter?: 1;
}

export default function PortfolioFilter1({}: PortfolioFilterProps) {
  const isotope = useRef<Isotope | null>(null);
  const [filterKey, setFilterKey] = useState("*");

  // Initialize Isotope
  useEffect(() => {
    const iso = new Isotope(".items-container", {
      itemSelector: ".masonry-item",
      percentPosition: true,
      masonry: { columnWidth: ".masonry-item" },
      transitionDuration: "0.75s",
    });
    isotope.current = iso;

    return () => iso.destroy();
  }, []);

  // Apply filter
  useEffect(() => {
    if (isotope.current) {
      filterKey === "*"
        ? isotope.current.arrange({ filter: "*" })
        : isotope.current.arrange({ filter: `.${filterKey}` });
    }
  }, [filterKey]);

  const handleFilterKeyChange = useCallback(
    (key: string) => () => setFilterKey(key),
    []
  );

  const activeBtn = (value: string) => (value === filterKey ? "filter active" : "filter");

    // lightbox statement
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    // Collect all lightbox images in one array
    const slides = [
        { src: "/assets/images/gallery/gallery-7.jpg" },
        { src: "/assets/images/gallery/gallery-8.jpg" },
        { src: "/assets/images/gallery/gallery-9.jpg" },
        { src: "/assets/images/gallery/gallery-10.jpg" },
        { src: "/assets/images/gallery/gallery-18.jpg" },
        { src: "/assets/images/gallery/gallery-19.jpg" },
        { src: "/assets/images/gallery/gallery-20.jpg" },
        { src: "/assets/images/gallery/gallery-21.jpg" },
        { src: "/assets/images/gallery/gallery-22.jpg" },
        { src: "/assets/images/gallery/gallery-23.jpg" },
        { src: "/assets/images/gallery/gallery-24.jpg" },
        { src: "/assets/images/gallery/gallery-25.jpg" },
    ];

  return (
        <section className="gallery-style-two sec-pad-3">
            <div className="sortable-masonry">
                <div className="auto-container">
                    <div className="filters centred mb_60">
                        <ul className="filter-tabs filter-btns clearfix">
                            <li className={activeBtn("*")} onClick={handleFilterKeyChange("*")}>View All</li>
                            <li className={activeBtn("cat-1")} onClick={handleFilterKeyChange("cat-1")}>Adventure</li>
                            <li className={activeBtn("cat-2")} onClick={handleFilterKeyChange("cat-2")}>Beach</li>
                            <li className={activeBtn("cat-3")} onClick={handleFilterKeyChange("cat-3")}>Cultural</li>
                            <li className={activeBtn("cat-4")} onClick={handleFilterKeyChange("cat-4")}>Wildlife</li>
                            <li className={activeBtn("cat-5")} onClick={handleFilterKeyChange("cat-5")}>Cityscapes</li>
                            <li className={activeBtn("cat-6")} onClick={handleFilterKeyChange("cat-6")}>Nature</li>
                        </ul>
                    </div>
                </div>
                <div className="outer-container pl_30 pr_30">
                    <div className="items-container row clearfix">
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-1 cat-3 cat-5">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-7.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Romania</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>Snow Trekking in the Carpathian Mountains</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-2 cat-4 cat-3 cat-6">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-8.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Kyoto, Japan</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>Autumn leaves at the Fushimi Inari Shrine.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-1 cat-3 cat-4 cat-5">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-9.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Rome, Italy</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>A walk through history at the Colosseum.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-2 cat-4 cat-1 cat-6">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-10.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Santorini, Greece</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>Sunset over the blue-domed churches.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-1 cat-3 cat-6 cat-5">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-18.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Rome, Italy</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>A walk through history at the Colosseum.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-2 cat-4 cat-5 cat-6">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-19.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Santorini, Greece</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(5); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>Sunset over the blue-domed churches.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-1 cat-3 cat-4 cat-5">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-20.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Kyoto, Japan</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(6); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>Autumn leaves at the Fushimi Inari Shrine.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-2 cat-4 cat-5 cat-6">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-21.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Romania</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(7); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>Snow Trekking in the Carpathian Mountains</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-1 cat-3 cat-6 cat-5">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-22.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Romania</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(8); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>Snow Trekking in the Carpathian Mountains</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-2 cat-4 cat-3 cat-6">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-23.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Kyoto, Japan</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(9); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>Autumn leaves at the Fushimi Inari Shrine.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-1 cat-3 cat-2 cat-5">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-24.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Rome, Italy</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(10); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>A walk through history at the Colosseum.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all cat-2 cat-4 cat-1 cat-6">
                            <div className="gallery-block-two">
                                <figure className="image-box"><Image src="/assets/images/gallery/gallery-25.jpg" alt="Image" width={442} height={570} priority /></figure>
                                <div className="content-box">
                                    <h3><a href="index-3.html">Santorini, Greece</a></h3>
                                    <div className="view-btn"><Link onClick={() => { setIndex(11); setOpen(true); }} className="lightbox-image" href=""><i className="flaticon-zoom-in"></i></Link></div>
                                    <p>Sunset over the blue-domed churches.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="auto-container">
                    <div className="pagination-wrapper pt_30">
                        <ul className="pagination">
                            <li><a href="/gallery-2" className="current">1</a></li>
                            <li><a href="/gallery-2">2</a></li>
                            <li><a href="/gallery-2">3</a></li>
                        </ul>
                        <ul className="pagination">
                            <li><a href="/gallery-2"><Image src="/assets/images/icons/icon-63.png" alt="Image" width={12} height={18} priority /></a></li>
                            <li><a href="/gallery-2"><Image src="/assets/images/icons/icon-64.png" alt="Image" width={12} height={18} priority /></a></li>
                        </ul>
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
  );
}
