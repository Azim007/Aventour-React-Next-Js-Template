import Link from "next/link";
import Image from "next/image";

export default function Team_Section() {

  return (
    <>
        <section className="team-section">
            <div className="auto-container">
                <div className="sec-title">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Team Members</span></div>
                    <h2>Meet Our Travel Experts</h2>
                    <p className="p_absolute r_0 b_7">Plan your journey to our most sought-after spots.</p>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                        <div className="team-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/team/team-1.png" alt="Image" width={370} height={400} priority /></figure>
                                <ul className="social-links">
                                    <li><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></li>
                                    <li><Link href="/index-2"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                                    <li><Link href="/index-2"><i className="flaticon-twitter"></i></Link></li>
                                </ul>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2">Olivia Morgan</Link></h3>
                                <span className="designation">Trip Planner</span>
                                <div className="other-link"><Link href="tel:+80456"><i className="flaticon-phone"></i><span>+80 45 6 * * *</span></Link><Link href="/index-2">Book & unlock</Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                        <div className="team-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/team/team-2.png" alt="Image" width={370} height={400} priority /></figure>
                                <ul className="social-links">
                                    <li><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></li>
                                    <li><Link href="/index-2"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                                    <li><Link href="/index-2"><i className="flaticon-twitter"></i></Link></li>
                                </ul>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2">Olivia Morgan</Link></h3>
                                <span className="designation">Trip Planner</span>
                                <div className="other-link"><Link href="tel:+80456"><i className="flaticon-phone"></i><span>+80 45 6 * * *</span></Link><Link href="/index-2">Book & unlock</Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                        <div className="team-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/team/team-3.png" alt="Image" width={370} height={400} priority /></figure>
                                <ul className="social-links">
                                    <li><Link href="/index-2"><i className="flaticon-instagram-logo"></i></Link></li>
                                    <li><Link href="/index-2"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                                    <li><Link href="/index-2"><i className="flaticon-twitter"></i></Link></li>
                                </ul>
                            </div>
                            <div className="lower-content">
                                <h3><Link href="/index-2">Olivia Morgan</Link></h3>
                                <span className="designation">Trip Planner</span>
                                <div className="other-link"><Link href="tel:+80456"><i className="flaticon-phone"></i><span>+80 45 6 * * *</span></Link><Link href="/index-2">Book & unlock</Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="common-lower-text centred">
                    <p>See All Faces Behind the Journey.</p>
                    <div className="link-box"><Link href="/team"><span>All Members</span><i className="flaticon-arrow"></i></Link></div>
                </div>
            </div>
        </section>
    </>
  )
}
