
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

export default function Tour_Page_Two() {
    

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Traveler Favorites" breadcrumbTitleTwo="Trip Plans" breadcrumbTitleThree="Traveler Favorites">
                <section className="travel-style-two sec-pad-3">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-5.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/tour-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/tour-2">Sunset & Spice Retreat</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$849</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Beaches</li>
                                                    <li>|</li>
                                                    <li>Resorts</li>
                                                    <li>|</li>
                                                    <li>Sunset cruises...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Nepal</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-6.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/tour-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/tour-2">Himalayan Adventure Trail</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.5</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,120</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>8 D - 7 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Everest view trek</li>
                                                    <li>|</li>
                                                    <li>Monasteries...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Paris, Rome</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-7.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/tour-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/tour-2">European City Explorer</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>5.0</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,899</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>9 D - 8 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Eiffel Tower</li>
                                                    <li>|</li>
                                                    <li>Colosseum</li>
                                                    <li>|</li>
                                                    <li>The Louvre...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Kenya & Tanzania</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-8.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/tour-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/tour-2">African Safari Escape</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$2,450</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Big Five game drives</li>
                                                    <li>|</li>
                                                    <li>Maasai village...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Nepal</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-13.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/tour-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/tour-2">Himalayan Adventure Trail</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.5</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,120</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>8 D - 7 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Everest view trek</li>
                                                    <li>|</li>
                                                    <li>Monasteries...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-14.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/tour-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/tour-2">Sunset & Spice Retreat</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$849</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Beaches</li>
                                                    <li>|</li>
                                                    <li>Resorts</li>
                                                    <li>|</li>
                                                    <li>Sunset cruises...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Kenya & Tanzania</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-15.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/tour-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/tour-2">African Safari Escape</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>4.6</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$2,450</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Big Five game drives</li>
                                                    <li>|</li>
                                                    <li>Maasai village...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 travel-block">
                                <div className="travel-block-two">
                                    <div className="location-box"><i className="flaticon-location"></i><span>Paris, Rome</span></div>
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/travel-16.jpg" alt="Image" width={150} height={152} priority /></figure>
                                            <div className="link-btn"><Link href="/tour-2"><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                        <div className="content-box">
                                            <div className="upper-content">
                                                <div className="title-box">
                                                    <h3><Link href="/tour-2">European City Explorer</Link></h3>
                                                    <div className="rating"><i className="flaticon-star"></i><span>5.0</span></div>
                                                </div>
                                                <div className="price-box">
                                                    <div className="price"><span className="special-text">$1,899</span> <span className="text"> / Traveler</span></div>
                                                    <div className="duration-box"><i className="flaticon-calendar-1"></i><span>9 D - 8 N</span></div>
                                                </div>
                                            </div>
                                            <div className="lower-content">
                                                <ul className="highlights-list">
                                                    <li>Eiffel Tower</li>
                                                    <li>|</li>
                                                    <li>Colosseum</li>
                                                    <li>|</li>
                                                    <li>The Louvre...</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="pagination-wrapper pt_30">
                            <ul className="pagination">
                                <li><Link href="/tour-2" className="current">1</Link></li>
                                <li><Link href="/tour-2">2</Link></li>
                                <li><Link href="/tour-2">3</Link></li>
                            </ul>
                            <ul className="pagination">
                                <li><Link href="/tour-2"><Image src="/assets/images/icons/icon-63.png" alt="Icon" width={12} height={18} priority /></Link></li>
                                <li><Link href="/tour-2"><Image src="/assets/images/icons/icon-64.png" alt="Icon" width={12} height={18} priority /></Link></li>
                            </ul>
                        </div>
                    </div>
                </section>
                <Award_Section/>
            </Layout>
        </div>
    )
}
