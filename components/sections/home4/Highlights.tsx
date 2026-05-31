
import Image from "next/image";
import Link from "next/link";

export default function Highlights_Section() {

  return (
    <>
        <section className="highlights-section centred">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/highlights-bg.jpg)" }}></div>
            <div className="auto-container">
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                        <div className="feature-block-two">
                            <div className="icon-box">
                                <div className="static-icon"><Image src="/assets/images/icons/icon-44.png" alt="Image" width={40} height={40} priority /></div>
                                <div className="overlay-icon"><Image src="/assets/images/icons/icon-45.png" alt="Image" width={40} height={40} priority /></div>
                            </div>
                            <h3>Planning &amp; Booking</h3>
                            <p>Seamless booking for flights, stays, tours, and more.</p>
                            <Link href="/index-4" className="theme-btn secondary-bg"><span>Read More</span><i className="flaticon-arrow"></i></Link>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                        <div className="feature-block-two">
                            <div className="icon-box">
                                <div className="static-icon"><Image src="/assets/images/icons/icon-46.png" alt="Image" width={40} height={40} priority /></div>
                                <div className="overlay-icon"><Image src="/assets/images/icons/icon-47.png" alt="Image" width={40} height={40} priority /></div>
                            </div>
                            <h3>Guidance &amp; Support</h3>
                            <p>Reliable support throughout your travel experience.</p>
                            <Link href="/index-4" className="theme-btn secondary-bg"><span>Read More</span><i className="flaticon-arrow"></i></Link>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                        <div className="feature-block-two">
                            <div className="icon-box">
                                <div className="static-icon"><Image src="/assets/images/icons/icon-48.png" alt="Image" width={35} height={40} priority /></div>
                                <div className="overlay-icon"><Image src="/assets/images/icons/icon-49.png" alt="Image" width={35} height={40} priority /></div>
                            </div>
                            <h3>Bespoke Getaways</h3>
                            <p>Personalized vacations with every detail curated.</p>
                            <Link href="/index-4" className="theme-btn secondary-bg"><span>Read More</span><i className="flaticon-arrow"></i></Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
