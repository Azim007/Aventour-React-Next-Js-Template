
import Image from "next/image";

export default function Working_Section() {

  return (
    <>
        <section className="working-section">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/working-bg.jpg)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred light z_2">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Let&apos;s Get Started</span></div>
                    <h2>How to Book Your Adventure</h2>
                    <p className="mt_12">Plan your journey to our most sought-after spots.</p>
                </div>
            </div>
            <div className="outer-container p_relative z_2 pl_60 pr_60">
                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                <div className="row clearfix">
                    <div className="col-lg-3 col-md-6 col-sm-12 working-block">
                        <div className="working-block-one">
                            <div className="count-box special-text">01</div>
                            <div className="inner-box">
                                <h3>Select Destination</h3>
                                <p>Browse our curated tours and pick the place that inspires you.</p>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-17.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-34.png" alt="Icon" width={40} height={40} priority /></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 working-block">
                        <div className="working-block-one">
                            <div className="count-box special-text">02</div>
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-35.png" alt="Icon" width={33} height={42} priority /></div>
                                </div>
                                <h3>Select Your Package</h3>
                                <p>Pick travel dates, number of travelers, and package options.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 working-block">
                        <div className="working-block-one">
                            <div className="count-box special-text">03</div>
                            <div className="inner-box">
                                <h3>Confirm & Pay</h3>
                                <p>Secure your spot now with easy, safe online payment.</p>
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-17.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-36.png" alt="Icon" width={42} height={33} priority /></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 working-block">
                        <div className="working-block-one">
                            <div className="count-box special-text">04</div>
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                    <div className="icon"><Image src="/assets/images/icons/icon-37.png" alt="Icon" width={43} height={40} priority /></div>
                                </div>
                                <h3>Get Ready to Explore</h3>
                                <p>Secure your trip online in minutes and get ready to explore.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
