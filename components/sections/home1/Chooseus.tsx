
import Image from "next/image";
import Link from "next/link";

export default function Chooseus_Section() {

  return (
    <>
        <section className="chooseus-section sec-pad-2 bg-color-1">
            <div className="bg-image">
                <div className="bg-shape-1" style={{ backgroundImage: "url(/assets/images/shape/shape-9.png)" }}></div>
                <div className="bg-shape-2 float-bob-x" style={{ backgroundImage: "url(/assets/images/shape/shape-10.png)" }}></div>
                <div className="bg-image-1" style={{ backgroundImage: "url(/assets/images/background/chooseus-bg.png)" }}></div>
            </div>
            <div className="auto-container">
                <div className="sec-title">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Why Aventour</span></div>
                    <h2>Your Trusted Travel Partner</h2>
                    <p className="mt_12">Guiding you to unforgettable experiences across the world&apos;s wonders.</p>
                </div>
                <div className="row clearfix">
                    <div className="col-xl-9 col-lg-12 big-column">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-6 col-sm-12 chooseus-block">
                                <div className="chooseus-block-one">
                                    <div className="icon-box"><Image src="/assets/images/icons/icon-9.png" alt="Icon" width={53} height={50} priority /></div>
                                    <h3><Link href="/">Curated Tours</Link></h3>
                                    <p>Only the best destinations and experiences, selected just for you.</p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 chooseus-block">
                                <div className="chooseus-block-one">
                                    <div className="icon-box"><Image src="/assets/images/icons/icon-10.png" alt="Icon" width={38} height={50} priority /></div>
                                    <h3><Link href="/">Guides Near You</Link></h3>
                                    <p>Get the best value with fair, transparent pricing and no hidden costs.</p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 chooseus-block">
                                <div className="chooseus-block-one">
                                    <div className="icon-box"><Image src="/assets/images/icons/icon-11.png" alt="Icon" width={47} height={50} priority /></div>
                                    <h3><Link href="/">Safety Knowledge</Link></h3>
                                    <p>Safe and simple payments for a stress-free booking experience.</p>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-12 chooseus-block">
                                <div className="chooseus-block-two">
                                    <div className="icon-box"><Image src="/assets/images/icons/icon-12.png" alt="Icon" width={50} height={50} priority /></div>
                                    <div className="inner-box">
                                        <h2>15+</h2>
                                        <h3><Link href="/">Years Experience</Link></h3>
                                        <p>Trusted travel expertise since 2010.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-12 chooseus-block">
                                <div className="chooseus-block-two">
                                    <div className="icon-box"><Image src="/assets/images/icons/icon-13.png" alt="Icon" width={50} height={50} priority /></div>
                                    <div className="inner-box">
                                        <h2>97%</h2>
                                        <h3><Link href="/">Satisfied Travelers</Link></h3>
                                        <p>Backed by real traveler reviews.</p>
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
