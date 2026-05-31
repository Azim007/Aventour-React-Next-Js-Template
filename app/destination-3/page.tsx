
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

export default function Destination_Page_Three() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Travel Styles" breadcrumbTitleTwo="Destinations" breadcrumbTitleThree="Travel Styles">
                <section className="travel-section centred pt_120">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-3 col-md-6 col-sm-12 travel-block">
                                <div className="travel-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/travel-1.jpg" alt="Image" width={270} height={300} priority /></figure>
                                        <div className="icon-box">
                                            <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                            <div className="icon"><Image src="/assets/images/icons/icon-30.png" alt="Icon" width={42} height={35} priority /></div>
                                        </div>
                                        <span className="text">25+ Places</span>
                                    </div>
                                    <div className="lower-content">
                                        <h3><Link href="/index-2"><span>Adventure Lite</span><i className="flaticon-arrow"></i></Link></h3>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 travel-block">
                                <div className="travel-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/travel-2.jpg" alt="Image" width={270} height={300} priority /></figure>
                                        <div className="icon-box">
                                            <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                            <div className="icon"><Image src="/assets/images/icons/icon-31.png" alt="Icon" width={40} height={40} priority /></div>
                                        </div>
                                        <span className="text">10+ Places</span>
                                    </div>
                                    <div className="lower-content">
                                        <h3><Link href="/index-2"><span>Island Vibes</span><i className="flaticon-arrow"></i></Link></h3>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 travel-block">
                                <div className="travel-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/travel-3.jpg" alt="Image" width={270} height={300} priority /></figure>
                                        <div className="icon-box">
                                            <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                            <div className="icon"><Image src="/assets/images/icons/icon-32.png" alt="Icon" width={40} height={36} priority /></div>
                                        </div>
                                        <span className="text">32+ Places</span>
                                    </div>
                                    <div className="lower-content">
                                        <h3><Link href="/index-2"><span>City Breaks</span><i className="flaticon-arrow"></i></Link></h3>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 travel-block">
                                <div className="travel-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/travel-4.jpg" alt="Image" width={270} height={300} priority /></figure>
                                        <div className="icon-box">
                                            <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                            <div className="icon"><Image src="/assets/images/icons/icon-33.png" alt="Icon" width={40} height={38} priority /></div>
                                        </div>
                                        <span className="text">18+ Places</span>
                                    </div>
                                    <div className="lower-content">
                                        <h3><Link href="/index-2"><span>Wildlife Trails</span><i className="flaticon-arrow"></i></Link></h3>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 travel-block">
                                <div className="travel-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/travel-9.jpg" alt="Image" width={270} height={300} priority /></figure>
                                        <div className="icon-box">
                                            <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                            <div className="icon"><Image src="/assets/images/icons/icon-32.png" alt="Icon" width={40} height={36} priority /></div>
                                        </div>
                                        <span className="text">32+ Places</span>
                                    </div>
                                    <div className="lower-content">
                                        <h3><Link href="/index-2"><span>Historic Corners</span><i className="flaticon-arrow"></i></Link></h3>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 travel-block">
                                <div className="travel-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/travel-10.jpg" alt="Image" width={270} height={300} priority /></figure>
                                        <div className="icon-box">
                                            <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                            <div className="icon"><Image src="/assets/images/icons/icon-33.png" alt="Icon" width={40} height={38} priority /></div>
                                        </div>
                                        <span className="text">18+ Places</span>
                                    </div>
                                    <div className="lower-content">
                                        <h3><Link href="/index-2"><span>Hike & Chill</span><i className="flaticon-arrow"></i></Link></h3>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 travel-block">
                                <div className="travel-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/travel-11.jpg" alt="Image" width={270} height={300} priority /></figure>
                                        <div className="icon-box">
                                            <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                            <div className="icon"><Image src="/assets/images/icons/icon-30.png" alt="Icon" width={42} height={35} priority /></div>
                                        </div>
                                        <span className="text">25+ Places</span>
                                    </div>
                                    <div className="lower-content">
                                        <h3><Link href="/index-2"><span>Spiritual Paths</span><i className="flaticon-arrow"></i></Link></h3>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 travel-block">
                                <div className="travel-block-one">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/travel-12.jpg" alt="Image" width={270} height={300} priority /></figure>
                                        <div className="icon-box">
                                            <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                            <div className="icon"><Image src="/assets/images/icons/icon-31.png" alt="Icon" width={40} height={40} priority /></div>
                                        </div>
                                        <span className="text">10+ Places</span>
                                    </div>
                                    <div className="lower-content">
                                        <h3><Link href="/index-2"><span>Romance Routes</span><i className="flaticon-arrow"></i></Link></h3>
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
