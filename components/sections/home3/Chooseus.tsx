
import Image from "next/image";

export default function Chooseus_Section() {

  return (
    <>
        <section className="chooseus-style-two bg-color-1">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-35.png)" }}></div>
            <div className="shape-layer">
                <div className="shape-1 float-bob-y" style={{ backgroundImage: "url(/assets/images/shape/shape-38.png)" }}></div>
                <div className="shape-2 float-bob-x" style={{ backgroundImage: "url(/assets/images/shape/shape-39.png)" }}></div>
                <div className="shape-3" style={{ backgroundImage: "url(/assets/images/shape/shape-40.png)" }}></div>
            </div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Why Aventour</span></div>
                    <h2>Your Trusted Travel Partner</h2>
                    <p className="mt_12">Guiding you to unforgettable experiences across the world&apos;s wonders.</p>
                </div>
                <div className="row align-items-center">
                    <div className="col-lg-3 col-md-12 col-sm-12 left-column">
                        <div className="left-content">
                            <div className="single-item">
                                <div className="icon-box">
                                    <div className="static-icon"><Image src="/assets/images/icons/icon-50.png" alt="Icon" width={40} height={43} priority /></div>
                                    <div className="overlay-icon"><Image src="/assets/images/icons/icon-51.png" alt="Icon" width={40} height={43} priority /></div>
                                </div>
                                <h3>Expert Travel <br />Planners</h3>
                                <p>Keep more of your profits with zero commission .</p>
                            </div>
                            <div className="single-item">
                                <div className="icon-box">
                                    <div className="static-icon"><Image src="/assets/images/icons/icon-52.png" alt="Icon" width={36} height={36} priority /></div>
                                    <div className="overlay-icon"><Image src="/assets/images/icons/icon-53.png" alt="Icon" width={36} height={36} priority /></div>
                                </div>
                                <h3>Secure & Easy <br />Booking</h3>
                                <p>Trade forex, commodities, indices, & more on one platform.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                        <div className="image-box">
                            <figure className="image"><Image src="/assets/images/resource/chooseus-1.jpg" alt="Image" width={501} height={476} priority /></figure>
                        </div>  
                    </div>
                    <div className="col-lg-3 col-md-12 col-sm-12 left-column">
                        <div className="right-content align-3">
                            <div className="single-item">
                                <div className="icon-box">
                                    <div className="static-icon"><Image src="/assets/images/icons/icon-54.png" alt="Icon" width={31} height={40} priority /></div>
                                    <div className="overlay-icon"><Image src="/assets/images/icons/icon-55.png" alt="Icon" width={31} height={40} priority /></div>
                                </div>
                                <h3>Iconic Curated <br />Destinations</h3>
                                <p>Trade with our secure, stable, and trusted protection.</p>
                            </div>
                            <div className="single-item">
                                <div className="icon-box">
                                    <div className="static-icon"><Image src="/assets/images/icons/icon-56.png" alt="Icon" width={28} height={40} priority /></div>
                                    <div className="overlay-icon"><Image src="/assets/images/icons/icon-57.png" alt="Icon" width={28} height={40} priority /></div>
                                </div>
                                <h3>Flexible Travel <br />Plans</h3>
                                <p>Instant help from trading experts whenever youneed it.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
