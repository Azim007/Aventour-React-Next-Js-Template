"use client";

import CountUp from "react-countup";

export default function Funfact_Section() {

  return (
    <>
        <section className="funfact-section centred">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/funfact-bg.jpg)" }}></div>
            <div className="auto-container">
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                        <div className="funfact-block-one">
                            <div className="count-outer">
                                <span className="odometer"><CountUp end={10} duration={2.5} /></span><span className="symble">k</span>
                            </div>
                            <h3>Happy Travelers</h3>
                            <div className="icon-box"><i className="flaticon-traveler"></i></div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                        <div className="funfact-block-one">
                            <div className="count-outer">
                                <span className="odometer"><CountUp end={35} duration={2.5} /></span><span className="symble">+</span>
                            </div>
                            <h3>Language Support</h3>
                            <div className="icon-box"><i className="flaticon-language"></i></div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                        <div className="funfact-block-one">
                            <div className="count-outer">
                                <span className="odometer"><CountUp end={98} duration={2.5} /></span><span className="symble">%</span>
                            </div>
                            <h3>Satisfied Travelers</h3>
                            <div className="icon-box"><i className="flaticon-rating-1"></i></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
