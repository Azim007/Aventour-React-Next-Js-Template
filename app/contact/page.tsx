
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/elements/ContactForm";
import Award_Section from "@/components/sections/home1/Award";

export default function Contact_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Contact Us" breadcrumbTitleThree="Contact Us">
                <section className="contact-section sec-pad-3">
                    <div className="auto-container">
                        <div className="inner-container">
                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-55.png)" }}></div>
                            <div className="row clearfix">
                                <div className="col-lg-5 col-md-12 col-sm-12 info-column">
                                    <div className="info-box mr_65">
                                        <div className="text-box">
                                            <h2>Reach Out to Us</h2>
                                            <p>Find answers in our <Link href="/faq">Faq</Link> section or contact us directly for more help.</p>
                                        </div>
                                        <div className="inner-box">
                                            <div className="single-item">
                                                <div className="inner">
                                                    <h5>Talk to Us</h5>
                                                    <p><Link href="tel:+8004567890102">+800 45 6789 01 & 02</Link></p>
                                                </div>
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-80.png" alt="Icon" width={24} height={24} priority /></div>
                                            </div>
                                            <div className="single-item">
                                                <div className="inner">
                                                    <h5>Message Us</h5>
                                                    <p><Link href="mailto:sendmail@example.com">sendmail@example.com</Link></p>
                                                </div>
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-81.png" alt="Icon" width={24} height={18} priority /></div>
                                            </div>
                                            <div className="single-item">
                                                <div className="inner">
                                                    <h5>Locate Us</h5>
                                                    <p>234 Sunset Blvd, CA 90026</p>
                                                </div>
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-82.png" alt="Icon" width={25} height={24} priority /></div>
                                            </div>
                                        </div>
                                        <div className="social-box">
                                            <h5>Social Connect</h5>
                                            <ul className="social-links">
                                                <li><Link href="/"><i className="flaticon-instagram-logo"></i></Link></li>
                                                <li><Link href="/"><i className="flaticon-youtube"></i></Link></li>
                                                <li><Link href="/"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                                                <li><Link href="/"><i className="flaticon-twitter"></i></Link></li>
                                                <li><Link href="/"><i className="flaticon-whatsapp"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-7 col-md-12 col-sm-12 form-column">
                                    <div className="booking-form">
                                        <ContactForm/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="location-section pb_120">
                    <div className="map-inner">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55945.16225505631!2d-73.90847969206546!3d40.66490264739892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1601263396347!5m2!1sen!2sbd"></iframe>
                    </div>
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-5 col-md-12 col-sm-12 offset-lg-7 inner-column">
                                <div className="inner-box p_relative ml_100">
                                    <div className="single-location-box">
                                        <figure className="image-box"><Image src="/assets/images/resource/location-1.jpg" alt="Image" width={370} height={220} priority /></figure>
                                        <div className="lower-content">
                                            <h4>Los Angeles, <span>USA</span></h4>
                                            <p>1234 Sunset Blvd, CA 90026</p>
                                            <div className="support-box">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-83.png" alt="Icon" width={22} height={22} priority /></div>
                                                <div className="inner">
                                                    <p><Link href="tel:2135550198">(213) 555-0198</Link></p>
                                                    <p><Link href="mailto:getsupport@example.com">getsupport@example.com</Link></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="single-location-box">
                                        <figure className="image-box"><Image src="/assets/images/resource/location-2.jpg" alt="Image" width={370} height={220} priority /></figure>
                                        <div className="lower-content">
                                            <h4>Paris, <span>Fr</span></h4>
                                            <p>25, rue de Rivoli ,75004</p>
                                            <div className="support-box">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-83.png" alt="Icon" width={22} height={22} priority /></div>
                                                <div className="inner">
                                                    <p><Link href="tel:6195550173">(619) 555-0173</Link></p>
                                                    <p><Link href="mailto:getsupport@example.com">getsupport@example.com</Link></p>
                                                </div>
                                            </div>
                                        </div>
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
