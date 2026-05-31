"use client";
import Image from "next/image";
import Link from "next/link"
export default function Footer2(){

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    };


    return(
        <>
        <footer className="footer-style-two bg-color-1">
            <div className="widget-section">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title">
                                    <h3>Useful Links</h3>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/index-2">Home</Link></li>
                                        <li><Link href="/tour">Tour Packages</Link></li>
                                        <li><Link href="/destination-1">Destinations</Link></li>
                                        <li><Link href="/about">About Us</Link></li>
                                        <li><Link href="/blog">Blog</Link></li>
                                        <li><Link href="/contact">Contact Us</Link></li>
                                        <li><Link href="/faq">Faq&apos;s</Link></li>
                                        <li><Link href="/index-2">Testimonials</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget instagram-widget">
                                <div className="widget-title">
                                    <h3>Instagram Post</h3>
                                </div>
                                <div className="widget-content">
                                    <ul className="image-list clearfix">
                                        <li><figure className="image"><Image src="/assets/images/resource/footer-1.jpg" alt="Image" width={80} height={80} priority /><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></figure></li>
                                        <li><figure className="image"><Image src="/assets/images/resource/footer-2.jpg" alt="Image" width={80} height={80} priority /><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></figure></li>
                                        <li><figure className="image"><Image src="/assets/images/resource/footer-3.jpg" alt="Image" width={80} height={80} priority /><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></figure></li>
                                        <li><figure className="image"><Image src="/assets/images/resource/footer-4.jpg" alt="Image" width={80} height={80} priority /><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></figure></li>
                                        <li><figure className="image"><Image src="/assets/images/resource/footer-5.jpg" alt="Image" width={80} height={80} priority /><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></figure></li>
                                        <li><figure className="image"><Image src="/assets/images/resource/footer-6.jpg" alt="Image" width={80} height={80} priority /><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></figure></li>
                                        <li><figure className="image"><Image src="/assets/images/resource/footer-7.jpg" alt="Image" width={80} height={80} priority /><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></figure></li>
                                        <li><figure className="image"><Image src="/assets/images/resource/footer-8.jpg" alt="Image" width={80} height={80} priority /><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></figure></li>
                                        <li><figure className="image"><Image src="/assets/images/resource/footer-9.jpg" alt="Image" width={80} height={80} priority /><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></figure></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget contact-widget">
                                <div className="widget-title">
                                    <h3>Get in Touch</h3>
                                </div>
                                <div className="widget-content">
                                    <div className="single-item">
                                        <div className="icon-box"><Image src="/assets/images/icons/icon-40.png" alt="Icon" width={24} height={24} priority /></div>
                                        <div className="inner">
                                            <span className="text">Talk to Us</span>
                                            <p><Link href="tel:+8004567890102">+800 45 6789 01 & 02</Link></p>
                                        </div>
                                    </div>
                                    <div className="single-item">
                                        <div className="icon-box"><Image src="/assets/images/icons/icon-41.png" alt="Icon" width={24} height={18} priority /></div>
                                        <div className="inner">
                                            <span className="text">Message Us</span>
                                            <p><Link href="mailto:mailus@example.com">mailus@example.com</Link></p>
                                        </div>
                                    </div>
                                    <div className="single-item">
                                        <div className="icon-box"><Image src="/assets/images/icons/icon-42.png" alt="Icon" width={25} height={24} priority /></div>
                                        <div className="inner">
                                            <span className="text">Locate Us</span>
                                            <p>234 Sunset Blvd, Los Angeles, CA 90026.</p>
                                            <div className="link-box mt_13"><Link href="/index-2"><span>View On Map</span><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget chat-widget">
                                <div className="widget-title">
                                    <h3>Live Support</h3>
                                </div>
                                <div className="widget-content">
                                    <div className="chat-box">
                                        <figure className="image"><Image src="/assets/images/resource/chat-1.png" alt="Image" width={70} height={70} priority /></figure>
                                        <h4>G.Lucas</h4>
                                        <p>Support Team</p>
                                        <span className="status">Available</span>
                                        <button type="button" className="theme-btn"><span>Start Live Chat</span><i className="flaticon-arrow"></i></button>
                                    </div>
                                    <ul className="social-links mt_30">
                                        <li><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></li>
                                        <li><Link href="/index-2"><i className="flaticon-youtube"></i></Link></li>
                                        <li><Link href="/index-2"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                                        <li><Link href="/index-2"><i className="flaticon-twitter"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="auto-container">
                    <div className="bottom-inner">
                        <div className="left-column">
                            <figure className="footer-logo"><Link href="/index-2"><Image src="/assets/images/logo.png" alt="Logo" width={249} height={48} priority /></Link></figure>
                            <p>Copyrights &copy; <Link href="/index-2">Aventour</Link> {new Date().getFullYear()}, All <br />rights reserved.</p>
                        </div>
                        <a className="scroll-to-target" href="#top" onClick={handleClick}><span>Back to Top</span><i className="flaticon-up-arrow"></i></a>
                    </div>
                </div>
            </div>
        </footer>
        </>
    )
}