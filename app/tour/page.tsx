'use client'
import { logger } from "@/lib/logger";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";
import CustomSelect from "@/components/elements/CustomSelect";
import PriceRangeSlider from "@/components/elements/PriceRangeSlider"

export default function Tour_Page() {

    const options = [
        { value: "0", label: "1days - 3 days" },
        { value: "1", label: "2days - 4 days" },
        { value: "2", label: "3days - 5 days" },
        { value: "3", label: "6days - 7 days" },
        { value: "4", label: "Others" },
    ];

    const handleSelectChange = (value: string) => {
        logger.log("Selected value:", value);
    };
    

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Popular Packages" breadcrumbTitleTwo="Trip Plans" breadcrumbTitleThree="Popular Packages">
                <section className="package-section">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                                <div className="package-sidebar mr_20">
                                    <div className="sidebar-widget search-widget">
                                        <div className="widget-title">
                                            <h3>Search</h3>
                                        </div>
                                        <div className="search-inner">
                                            <form action="/tour" method="post">
                                                <div className="form-group">
                                                    <input type="search" name="search-field" placeholder="keyword" required />
                                                    <button type="submit"><i className="flaticon-zoom"></i></button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget category-widget">
                                        <div className="widget-title">
                                            <h3>Experiences</h3>
                                            <i className="flaticon-down-arrow"></i>
                                        </div>
                                        <div className="widget-content">
                                            <ul className="category-list clearfix">
                                                <li><Link href="/tour">Adventure Lite</Link></li>
                                                <li><Link href="/tour">Island Vibes</Link></li>
                                                <li><Link href="/tour">City Breaks</Link></li>
                                                <li><Link href="/tour">Wildlife Trails</Link></li>
                                                <li><Link href="/tour">Historic Corners</Link></li>
                                                <li><Link href="/tour">Hike & Chills</Link></li>
                                                <li><Link href="/tour">Spiritual Path</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget filter-widget">
                                        <div className="widget-title">
                                            <h3>Price Range</h3>
                                            <i className="flaticon-down-arrow"></i>
                                        </div>
                                        <div className="range-slider">
                                            <PriceRangeSlider/>
                                            <div className="price-range-slider mb_4"></div>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget duration-widget">
                                        <div className="widget-title">
                                            <h3>Duration</h3>
                                            <i className="flaticon-down-arrow"></i>
                                        </div>
                                        <div className="widget-content">
                                            <div className="select-box">
                                                <CustomSelect options={options} placeholder="1days - 3 days" onChange={handleSelectChange} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget rating-widget">
                                        <div className="widget-title">
                                            <h3>Rating</h3>
                                            <i className="flaticon-down-arrow"></i>
                                        </div>
                                        <div className="widget-content">
                                            <ul className="rating-list clearfix">
                                                <li><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i></li>
                                                <li><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star light"></i><span>and above</span></li>
                                                <li><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star light"></i><i className="flaticon-star light"></i><span>and above</span></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                                <div className="main-content p_relative">
                                    <div className="sort-box">
                                        <p>Showing 1 - 8 of 20 results</p>
                                        <div className="select-box">
                                            <span className="text">Sort  by: </span>
                                            <select className="selectmenu">
                                                <option>Newest</option>
                                                <option>New Package</option>
                                                <option>Popular Package</option>
                                                <option>Discount Package</option>
                                                <option>Best Package</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="row clearfix">
                                        <div className="col-lg-6 col-md-6 col-sm-12 package-block">
                                            <div className="package-block-one">
                                                <div className="inner-box">
                                                    <div className="title-box">
                                                        <div className="location"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                                        <h3><Link href="/tour">Sunset & Spice Retreat</Link></h3>
                                                    </div>
                                                    <div className="image-box">
                                                        <figure className="image"><Image src="/assets/images/resource/package-1.png" alt="Image" width={350} height={290} priority /></figure>
                                                    </div>
                                                    <div className="lower-content">
                                                        <div className="price-rating">
                                                            <div className="price"><span className="special-text">$849</span><span className="text">/ Traveler</span></div>
                                                            <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                        </div>
                                                        <div className="lower-box">
                                                            <div className="duration-box">
                                                                <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                                                <div className="text-box">
                                                                    <span>Duration</span>
                                                                    <p>7 Days - 6 Nights</p>
                                                                </div>
                                                            </div>
                                                            <div className="link"><Link href="/tour"><i className="flaticon-arrow"></i></Link></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 package-block">
                                            <div className="package-block-one">
                                                <div className="inner-box">
                                                    <div className="title-box">
                                                        <div className="location"><i className="flaticon-location"></i><span>Nepal</span></div>
                                                        <h3><Link href="/tour">Himalayan Adventure Trail</Link></h3>
                                                    </div>
                                                    <div className="image-box">
                                                        <figure className="image"><Image src="/assets/images/resource/package-2.png" alt="Image" width={350} height={290} priority /></figure>
                                                    </div>
                                                    <div className="lower-content">
                                                        <div className="price-rating">
                                                            <div className="price"><span className="special-text">$1,120</span><span className="text">/ Traveler</span></div>
                                                            <div className="rating"><i className="flaticon-star"></i><span>4.5</span></div>
                                                        </div>
                                                        <div className="lower-box">
                                                            <div className="duration-box">
                                                                <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                                                <div className="text-box">
                                                                    <span>Duration</span>
                                                                    <p>8 Days - 7 Nights</p>
                                                                </div>
                                                            </div>
                                                            <div className="link"><Link href="/tour"><i className="flaticon-arrow"></i></Link></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 package-block">
                                            <div className="package-block-one">
                                                <div className="inner-box">
                                                    <div className="title-box">
                                                        <div className="location"><i className="flaticon-location"></i><span>Paris, Rome</span></div>
                                                        <h3><Link href="/tour">European City Explorer</Link></h3>
                                                    </div>
                                                    <div className="image-box">
                                                        <figure className="image"><Image src="/assets/images/resource/package-3.png" alt="Image" width={350} height={290} priority /></figure>
                                                    </div>
                                                    <div className="lower-content">
                                                        <div className="price-rating">
                                                            <div className="price"><span className="special-text">$1,899</span><span className="text">/ Traveler</span></div>
                                                            <div className="rating"><i className="flaticon-star"></i><span>5.0</span></div>
                                                        </div>
                                                        <div className="lower-box">
                                                            <div className="duration-box">
                                                                <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                                                <div className="text-box">
                                                                    <span>Duration</span>
                                                                    <p>9 Days - 8 Nights</p>
                                                                </div>
                                                            </div>
                                                            <div className="link"><Link href="/tour"><i className="flaticon-arrow"></i></Link></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 package-block">
                                            <div className="package-block-one">
                                                <div className="inner-box">
                                                    <div className="title-box">
                                                        <div className="location"><i className="flaticon-location"></i><span>Kenya & Tanzania</span></div>
                                                        <h3><Link href="/tour">African Safari Escape</Link></h3>
                                                    </div>
                                                    <div className="image-box">
                                                        <figure className="image"><Image src="/assets/images/resource/package-4.png" alt="Image" width={350} height={290} priority /></figure>
                                                    </div>
                                                    <div className="lower-content">
                                                        <div className="price-rating">
                                                            <div className="price"><span className="special-text">$2450</span><span className="text">/ Traveler</span></div>
                                                            <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                        </div>
                                                        <div className="lower-box">
                                                            <div className="duration-box">
                                                                <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                                                <div className="text-box">
                                                                    <span>Duration</span>
                                                                    <p>7 Days - 6 Nights</p>
                                                                </div>
                                                            </div>
                                                            <div className="link"><Link href="/tour"><i className="flaticon-arrow"></i></Link></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 package-block">
                                            <div className="package-block-one">
                                                <div className="inner-box">
                                                    <div className="title-box">
                                                        <div className="location"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                                        <h3><Link href="/tour">Sunset & Spice Retreat</Link></h3>
                                                    </div>
                                                    <div className="image-box">
                                                        <figure className="image"><Image src="/assets/images/resource/package-5.png" alt="Image" width={350} height={290} priority /></figure>
                                                    </div>
                                                    <div className="lower-content">
                                                        <div className="price-rating">
                                                            <div className="price"><span className="special-text">$849</span><span className="text">/ Traveler</span></div>
                                                            <div className="rating"><i className="flaticon-star"></i><span>4.5</span></div>
                                                        </div>
                                                        <div className="lower-box">
                                                            <div className="duration-box">
                                                                <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                                                <div className="text-box">
                                                                    <span>Duration</span>
                                                                    <p>7 Days - 6 Nights</p>
                                                                </div>
                                                            </div>
                                                            <div className="link"><Link href="/tour"><i className="flaticon-arrow"></i></Link></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 package-block">
                                            <div className="package-block-one">
                                                <div className="inner-box">
                                                    <div className="title-box">
                                                        <div className="location"><i className="flaticon-location"></i><span>Nepal</span></div>
                                                        <h3><Link href="/tour">Himalayan Adventure Trail</Link></h3>
                                                    </div>
                                                    <div className="image-box">
                                                        <figure className="image"><Image src="/assets/images/resource/package-6.png" alt="Image" width={350} height={290} priority /></figure>
                                                    </div>
                                                    <div className="lower-content">
                                                        <div className="price-rating">
                                                            <div className="price"><span className="special-text">$1,120</span><span className="text">/ Traveler</span></div>
                                                            <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                        </div>
                                                        <div className="lower-box">
                                                            <div className="duration-box">
                                                                <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                                                <div className="text-box">
                                                                    <span>Duration</span>
                                                                    <p>8 Days - 7 Nights</p>
                                                                </div>
                                                            </div>
                                                            <div className="link"><Link href="/tour"><i className="flaticon-arrow"></i></Link></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 package-block">
                                            <div className="package-block-one">
                                                <div className="inner-box">
                                                    <div className="title-box">
                                                        <div className="location"><i className="flaticon-location"></i><span>Paris, Rome</span></div>
                                                        <h3><Link href="/tour">European City Explorer</Link></h3>
                                                    </div>
                                                    <div className="image-box">
                                                        <figure className="image"><Image src="/assets/images/resource/package-7.png" alt="Image" width={350} height={290} priority /></figure>
                                                    </div>
                                                    <div className="lower-content">
                                                        <div className="price-rating">
                                                            <div className="price"><span className="special-text">$1,899</span><span className="text">/ Traveler</span></div>
                                                            <div className="rating"><i className="flaticon-star"></i><span>5.0</span></div>
                                                        </div>
                                                        <div className="lower-box">
                                                            <div className="duration-box">
                                                                <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                                                <div className="text-box">
                                                                    <span>Duration</span>
                                                                    <p>9 Days - 8 Nights</p>
                                                                </div>
                                                            </div>
                                                            <div className="link"><Link href="/tour"><i className="flaticon-arrow"></i></Link></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 package-block">
                                            <div className="package-block-one">
                                                <div className="inner-box">
                                                    <div className="title-box">
                                                        <div className="location"><i className="flaticon-location"></i><span>Kenya & Tanzania</span></div>
                                                        <h3><Link href="/tour">African Safari Escape</Link></h3>
                                                    </div>
                                                    <div className="image-box">
                                                        <figure className="image"><Image src="/assets/images/resource/package-8.png" alt="Image" width={350} height={290} priority /></figure>
                                                    </div>
                                                    <div className="lower-content">
                                                        <div className="price-rating">
                                                            <div className="price"><span className="special-text">$2,450</span><span className="text">/ Traveler</span></div>
                                                            <div className="rating"><i className="flaticon-star"></i><span>4.9</span></div>
                                                        </div>
                                                        <div className="lower-box">
                                                            <div className="duration-box">
                                                                <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                                                <div className="text-box">
                                                                    <span>Duration</span>
                                                                    <p>7 Days - 6 Nights</p>
                                                                </div>
                                                            </div>
                                                            <div className="link"><Link href="/tour"><i className="flaticon-arrow"></i></Link></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pagination-wrapper pt_30">
                                        <ul className="pagination">
                                            <li><Link href="/tour" className="current">1</Link></li>
                                            <li><Link href="/tour">2</Link></li>
                                            <li><Link href="/tour">3</Link></li>
                                        </ul>
                                        <ul className="pagination">
                                            <li><Link href="/tour"><Image src="/assets/images/icons/icon-63.png" alt="Icon" width={12} height={18} priority /></Link></li>
                                            <li><Link href="/tour"><Image src="/assets/images/icons/icon-64.png" alt="Icon" width={12} height={18} priority /></Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <Award_Section/>
            </Layout>
        </div>
    )
}
