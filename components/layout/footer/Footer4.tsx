import Image from "next/image";
import Link from "next/link"

export default function Footer4() {
    return (
        <>
        
        <footer className="footer-style-four">
            <div className="auto-container">
                <div className="footer-top">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12 col-sm-12 text-column">
                            <div className="text-box">
                                <h2>Subscribe us to <br />Recieve our Updates...</h2>
                                <p>Subscribe to receive news, offers, and updates.</p>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 form-column">
                            <div className="form-inner">
                                <form action="/index-4" method="post">
                                    <div className="form-group">
                                        <input type="email" name="email" placeholder="Enter your email" required />
                                        <button type="submit"><span>Subscribe Us</span><i className="flaticon-arrow"></i></button>
                                    </div>
                                </form>
                                <div className="social-box">
                                    <span className="text">Social Connect</span>
                                    <ul className="social-list">
                                        <li><Link href="/index-4"><i className="flaticon-instagram-logo"></i></Link></li>
                                        <li><Link href="/index-4"><i className="flaticon-youtube"></i></Link></li>
                                        <li><Link href="/index-4"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                                        <li><Link href="/index-4"><i className="flaticon-twitter"></i></Link></li>
                                        <li><Link href="/index-4"><i className="flaticon-whatsapp"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="widget-section">
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget logo-widget mt_7">
                                <figure className="footer-logo"><Link href="/index-4"><Image src="/assets/images/logo-2.png" alt="Logo" width={249} height={48} priority /></Link></figure>
                                <p>Travel agency specializing in curated tours, personalized experiences, and seamless bookings worldwide.</p>
                                <Link href="tel:+11122233300" className="theme-btn"><span>Book a Video Call</span><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title">
                                    <h3>Useful Links</h3>
                                </div>
                                <div className="widget-content">
                                    <div className="row clearfix">
                                        <div className="col-lg-6 col-md-6 col-sm-12 links-column">
                                            <ul className="links-list clearfix">
                                                <li><Link href="/index-4">Home</Link></li>
                                                <li><Link href="/tour">Tour Packages</Link></li>
                                                <li><Link href="/destination-1">Destinations</Link></li>
                                                <li><Link href="/about">About Us</Link></li>
                                                <li><Link href="/blog">Blog</Link></li>
                                                <li><Link href="/contact">Contact Us</Link></li>
                                            </ul>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 links-column">
                                            <ul className="links-list clearfix">
                                                <li><Link href="/index-4">Beach Escapes</Link></li>
                                                <li><Link href="/index-4">Wildlife Tours</Link></li>
                                                <li><Link href="/index-4">Cultural Trips</Link></li>
                                                <li><Link href="/index-4">Luxury Travel</Link></li>
                                                <li><Link href="/index-4">Group Adventures</Link></li>
                                                <li><Link href="/index-4">Cultural</Link></li>
                                                <li><Link href="/index-4">Honeymoon</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget post-widget">
                                <div className="widget-title">
                                    <h3>Travel Tips</h3>
                                </div>
                                <div className="post-inner">
                                    <article className="post">
                                        <figure className="image-box"><Image src="/assets/images/resource/post-1.jpg" alt="Image" width={80} height={80} priority /></figure>
                                        <div className="inner">
                                            <h4><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just</Link></h4>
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
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="auto-container">
                    <div className="bottom-inner">
                        <div className="copyright"><p>Copyrights &copy; <Link href="/index-4">Aventour</Link> {new Date().getFullYear()}, All rights reserved.</p></div>
                        <ul className="footer-card">
                            <li><span>We Accpet</span></li>
                            <li><Link href="/index-4"><Image src="/assets/images/resource/card-1.png" alt="Image" width={42} height={30} priority /></Link></li>
                            <li><Link href="/index-4"><Image src="/assets/images/resource/card-2.png" alt="Image" width={42} height={30} priority /></Link></li>
                            <li><Link href="/index-4"><Image src="/assets/images/resource/card-3.png" alt="Image" width={42} height={30} priority /></Link></li>
                            <li><Link href="/index-4"><Image src="/assets/images/resource/card-4.png" alt="Image" width={42} height={30} priority /></Link></li>
                            <li><Link href="/index-4"><Image src="/assets/images/resource/card-5.png" alt="Image" width={42} height={30} priority /></Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>

        </>
    )
}
