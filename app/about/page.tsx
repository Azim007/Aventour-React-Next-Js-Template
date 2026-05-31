"use client";

import CountUp from "react-countup";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import VideoModal from "@/components/elements/VideoPopup";
import Award_Section from "@/components/sections/home1/Award";
import Highlights_Section from "@/components/sections/home4/Highlights";
import Chooseus_Section from "@/components/sections/home3/Chooseus";
import Team_Section from "@/components/sections/home2/Team";

export default function About_Page() {
    

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="About Our Agency" breadcrumbTitleTwo="About" breadcrumbTitleThree="About Us">
                <section className="about-section">
                    <div className="auto-container">
                        <div className="about-content pb_90">
                            <div className="row clearfix">
                                <div className="col-lg-4 col-md-12 col-sm-12 image-column">
                                    <div className="image-box">
                                        <div className="image-shape z_1 float-bob-y" style={{ backgroundImage: "url(/assets/images/shape/shape-51.png)" }}></div>
                                        <figure className="image image-1"><Image src="/assets/images/resource/about-1.jpg" alt="Image" width={340} height={298} priority /></figure>
                                        <figure className="image image-2"><Image src="/assets/images/resource/about-2.jpg" alt="Image" width={370} height={266} priority /></figure>
                                        <div className="video-box" style={{ backgroundImage: "url(/assets/images/resource/about-3.jpg)" }}>
                                            <VideoModal/>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                                    <div className="content-box">
                                        <div className="sec-title">
                                            <div className="sub-title"><i className="flaticon-parachuting"></i><span>Behind the Adventure</span></div>
                                            <h2>Inspired by the World, Designed for You Naturally</h2>
                                        </div>
                                        <div className="inner-box mb_60">
                                            <div className="row clearfix">
                                                <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                                    <figure className="image mr_30"><Image src="/assets/images/resource/about-4.jpg" alt="Image" width={340} height={218} priority /></figure>
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-sm-12 text-column">
                                                    <div className="text-box">
                                                        <p>Every journey we craft is rooted in the beauty of global cultures and tailored with care to match your unique travel style—making each trip feel natural, personal, and unforgettable from start to finish.</p>
                                                        <Link href="/about" className="theme-btn"><span>Explore More</span><i className="flaticon-arrow"></i></Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="feature-box">
                                            <div className="row clearfix">
                                                <div className="col-lg-6 col-md-6 col-sm-12 feature-block">
                                                    <div className="feature-block-one">
                                                        <div className="icon-box"><Image src="/assets/images/icons/icon-28.png" alt="Icon" width={42} height={40} priority /></div>
                                                        <h3>Curated With Care</h3>
                                                        <p>Designed for comfort, quality and unforgettable memories.</p>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-sm-12 feature-block">
                                                    <div className="feature-block-one">
                                                        <div className="icon-box"><Image src="/assets/images/icons/icon-29.png" alt="Icon" width={46} height={40} priority /></div>
                                                        <h3>Explore With Ease</h3>
                                                        <p>Travel made smooth, simple, and worry-free for you.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="funfact-box centred">
                            <div className="row clearfix">
                                <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                                    <div className="funfact-block-one">
                                        <div className="light-icon"><i className="flaticon-traveler"></i></div>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={10} duration={2.5} /></span><span className="symble">k</span>
                                        </div>
                                        <h3>Happy Travelers</h3>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                                    <div className="funfact-block-one">
                                        <div className="light-icon"><i className="flaticon-language"></i></div>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={35} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                        <h3>Language Support</h3>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                                    <div className="funfact-block-one">
                                        <div className="light-icon"><i className="flaticon-rating-1"></i></div>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={98} duration={2.5} /></span><span className="symble">%</span>
                                        </div>
                                        <h3>Satisfied Travelers</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <Highlights_Section/>
                <Chooseus_Section/>
                <Team_Section/>
                <Award_Section/>
            </Layout>
        </div>
    )
}
