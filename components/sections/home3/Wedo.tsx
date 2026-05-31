
import Image from "next/image";
import Link from "next/link";

export default function Wedo_Section() {

  return (
    <>
        <section className="wedo-section">
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>What We Do</span></div>
                    <h2>Tailored Travel Solutions</h2>
                    <p className="mt_12">Adventure, luxury, culture — your choice, your way.</p>
                </div>
                <div className="inner-container centred">
                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-25.png)" }}></div>
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                            <div className="feature-block-two">
                                <div className="icon-box">
                                    <div className="static-icon"><Image src="/assets/images/icons/icon-44.png" alt="Icon" width={40} height={40} priority /></div>
                                    <div className="overlay-icon"><Image src="/assets/images/icons/icon-45.png" alt="Icon" width={40} height={40} priority /></div>
                                </div>
                                <h3>Planning & Booking</h3>
                                <p>Seamless booking for flights, stays, tours, and more.</p>
                                <Link href="/index-3" className="theme-btn secondary-bg"><span>Read More</span><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                            <div className="feature-block-two">
                                <div className="icon-box">
                                    <div className="static-icon"><Image src="/assets/images/icons/icon-46.png" alt="Icon" width={40} height={40} priority /></div>
                                    <div className="overlay-icon"><Image src="/assets/images/icons/icon-47.png" alt="Icon" width={40} height={40} priority /></div>
                                </div>
                                <h3>Guidance & Support</h3>
                                <p>Reliable support throughout your travel experience.</p>
                                <Link href="/index-3" className="theme-btn secondary-bg"><span>Read More</span><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                            <div className="feature-block-two">
                                <div className="icon-box">
                                    <div className="static-icon"><Image src="/assets/images/icons/icon-48.png" alt="Icon" width={35} height={40} priority /></div>
                                    <div className="overlay-icon"><Image src="/assets/images/icons/icon-49.png" alt="Icon" width={35} height={40} priority /></div>
                                </div>
                                <h3>Bespoke Getaways</h3>
                                <p>Personalized vacations with every detail curated.</p>
                                <Link href="/index-3" className="theme-btn secondary-bg"><span>Read More</span><i className="flaticon-arrow"></i></Link>
                            </div>
                        </div>
                    </div>
                    <div className="lower-content pt_70">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-12 col-sm-12 award-block">
                                <div className="award-block-one">
                                    <div className="award-image"><Image src="/assets/images/icons/award-3.png" alt="Icon" width={220} height={80} priority /></div>
                                    <ul className="rating-box">
                                        <li><span>4.9</span></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                    </ul>
                                    <p>Based on 5k Traveler Reviews</p>
                                </div>
                            </div>
                            <div className="col-lg-8 col-md-12 col-sm-12 big-column">
                                <div className="highlights-box">
                                    <div className="row clearfix">
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="single-item">
                                                <div className="icon-box"><i className="flaticon-checklist"></i></div>
                                                <h3>Planning and Booking <br />Services</h3>
                                                <p>Travel help and local experiences.</p>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="single-item">
                                                <div className="icon-box"><i className="flaticon-checklist"></i></div>
                                                <h3>On-Trip Support and Experiences</h3>
                                                <p>On-trip help and unique experiences.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
