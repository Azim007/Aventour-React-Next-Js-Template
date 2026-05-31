'use client'
import { logger } from "@/lib/logger";
import Image from "next/image";
import Link from "next/link";
import CustomSelect from "@/components/elements/CustomSelect";

export default function Footer1() {

    const options = [
        { value: "0", label: "USD" },
        { value: "1", label: "AUD" },
        { value: "2", label: "EUR" },
        { value: "3", label: "XCD" },
        { value: "4", label: "ARS" },
    ];

    const options2 = [
        { value: "0", label: "En" },
        { value: "1", label: "Ch" },
        { value: "2", label: "Sp" },
        { value: "3", label: "Tu" },
        { value: "4", label: "Jp" },
    ];

    const handleSelectChange = (value: string) => {
        logger.log("Selected value:", value);
    };

    return (
        <>
        
        <footer className="main-footer bg-color-1">
            <div className="auto-container">
                <div className="widget-section">
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget logo-widget p_relative t_7">
                                <figure className="footer-logo"><Link href="/"><Image src="/assets/images/logo.png" alt="Logo" width={249} height={48} priority /></Link></figure>
                                <p>Discover, Plan and Go — Right from Your Phone</p>
                                <ul className="download-list clearfix">
                                    <li>
                                        <Link href="/">
                                            <Image src="/assets/images/icons/icon-18.png" alt="Icon" width={17} height={18} priority />
                                            <span>Google Play</span>
                                            <i className="flaticon-arrow"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/">
                                            <Image src="/assets/images/icons/icon-19.png" alt="Icon" width={18} height={18} priority />
                                            <span>App Store</span>
                                            <i className="flaticon-arrow"></i>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title">
                                    <h3>Top Picks</h3>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/">Beach Escapes</Link></li>
                                        <li><Link href="/">Wildlife Tours</Link></li>
                                        <li><Link href="/">Cultural Trips</Link></li>
                                        <li><Link href="/">Luxury Travel</Link></li>
                                        <li><Link href="/">Group Adventures</Link></li>
                                        <li><Link href="/">Cultural</Link></li>
                                        <li><Link href="/">Honeymoon</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title">
                                    <h3>Useful Links</h3>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/">Home</Link></li>
                                        <li><Link href="/tour">Tour Packages</Link></li>
                                        <li><Link href="/destination-1">Destinations</Link></li>
                                        <li><Link href="/about">About Us</Link></li>
                                        <li><Link href="/blog">Blog</Link></li>
                                        <li><Link href="/contact">Contact Us</Link></li>
                                        <li><Link href="/faq">Faq&apos;s</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget subscribe-widget">
                                <div className="widget-title">
                                    <h3>Newsletter</h3>
                                </div>
                                <div className="widget-content">
                                    <p>Subscribe for exclusive offers, expert tips, and curated travel inspiration.</p>
                                    <form action="/contact" method="post">
                                        <div className="form-group">
                                            <input type="email" name="email" placeholder="Email address" required />
                                            <button type="submit" className="theme-btn"><span>Subscribe Us</span><i className="flaticon-arrow"></i></button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-info pb_35">
                    <div className="row">
                        <div className="col-lg-4 col-md-6 col-sm-12 info-column">
                            <div className="single-info-box">
                                <div className="text-box">
                                    <span>Talk to Us</span>
                                    <p><Link href="tel:+80045678901">+800 45 6789 01</Link> & 02</p>
                                </div>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-20.png" alt="Icon" width={24} height={24} priority /></div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 info-column">
                            <div className="single-info-box">
                                <div className="text-box">
                                    <span>Message Us</span>
                                    <p><Link href="mailto:sendmail@example.com">sendmail@example.com</Link></p>
                                </div>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-21.png" alt="Icon" width={24} height={18} priority /></div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 info-column">
                            <div className="single-info-box">
                                <div className="text-box">
                                    <span>Locate Us</span>
                                    <p>234 Sunset Blvd, CA 90026</p>
                                </div>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-22.png" alt="Icon" width={25} height={24} priority /></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="bottom-inner">
                        <div className="copyright"><p>&copy; <Link href="/">Aventour</Link> {new Date().getFullYear()}, All rights reserved.</p></div>
                        <ul className="social-links">
                            <li><Link href="/"><i className="flaticon-instagram-logo"></i></Link></li>
                            <li><Link href="/"><i className="flaticon-youtube"></i></Link></li>
                            <li><Link href="/"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                            <li><Link href="/"><i className="flaticon-twitter"></i></Link></li>
                            <li><Link href="/"><i className="flaticon-whatsapp"></i></Link></li>
                        </ul>
                        <div className="right-column">
                            <div className="language-box">
                                <span className="text">Curr:</span>
                                <div className="select-box">
                                    <CustomSelect options={options} placeholder="USD" onChange={handleSelectChange} />
                                </div>
                            </div>
                            <div className="language-box">
                                <span className="text">Lang:</span>
                                <div className="select-box">
                                    <CustomSelect options={options2} placeholder="En" onChange={handleSelectChange} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>

        </>
    )
}
