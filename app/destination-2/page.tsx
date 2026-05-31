
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

export default function Destination_Page_Two() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Tour Categories" breadcrumbTitleTwo="Destinations" breadcrumbTitleThree="Tour Categories">
                <section className="categories-section alternate-2 pt_120 pb_90">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-3 col-md-6 col-sm-12 categories-block">
                                <div className="categories-block-one">
                                    <div className="title-box">
                                        <h3><Link href="/">Adventure Lite</Link></h3>
                                    </div>
                                    <figure className="image-box"><Image src="/assets/images/resource/categories-1.png" alt="Image" width={270} height={298} priority /></figure>
                                    <div className="lower-content">
                                        <p>25+ Destinations</p>
                                        <span className="special-text price">From $299</span>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 categories-block">
                                <div className="categories-block-one">
                                    <div className="title-box">
                                        <h3><Link href="/">Island Vibes</Link></h3>
                                    </div>
                                    <figure className="image-box"><Image src="/assets/images/resource/categories-2.png" alt="Image" width={270} height={298} priority /></figure>
                                    <div className="lower-content">
                                        <p>10+ Destinations</p>
                                        <span className="special-text price">From $149</span>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 categories-block">
                                <div className="categories-block-one">
                                    <div className="title-box">
                                        <h3><Link href="/">City Breaks</Link></h3>
                                    </div>
                                    <figure className="image-box"><Image src="/assets/images/resource/categories-3.png" alt="Image" width={270} height={298} priority /></figure>
                                    <div className="lower-content">
                                        <p>32+ Destinations</p>
                                        <span className="special-text price">From $179</span>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 categories-block">
                                <div className="categories-block-one">
                                    <div className="title-box">
                                        <h3><Link href="/">Wildlife Trails</Link></h3>
                                    </div>
                                    <figure className="image-box"><Image src="/assets/images/resource/categories-4.png" alt="Image" width={270} height={298} priority /></figure>
                                    <div className="lower-content">
                                        <p>18+ Destinations</p>
                                        <span className="special-text price">From $249</span>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 categories-block">
                                <div className="categories-block-one">
                                    <div className="title-box">
                                        <h3><Link href="/">Historic Corners</Link></h3>
                                    </div>
                                    <figure className="image-box"><Image src="/assets/images/resource/categories-5.png" alt="Image" width={270} height={298} priority /></figure>
                                    <div className="lower-content">
                                        <p>32+ Destinations</p>
                                        <span className="special-text price">From $179</span>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 categories-block">
                                <div className="categories-block-one">
                                    <div className="title-box">
                                        <h3><Link href="/">Hike & Chill</Link></h3>
                                    </div>
                                    <figure className="image-box"><Image src="/assets/images/resource/categories-6.png" alt="Image" width={270} height={298} priority /></figure>
                                    <div className="lower-content">
                                        <p>18+ Destinations</p>
                                        <span className="special-text price">From $249</span>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 categories-block">
                                <div className="categories-block-one">
                                    <div className="title-box">
                                        <h3><Link href="/">Spiritual Paths</Link></h3>
                                    </div>
                                    <figure className="image-box"><Image src="/assets/images/resource/categories-7.png" alt="Image" width={270} height={298} priority /></figure>
                                    <div className="lower-content">
                                        <p>25+ Destinations</p>
                                        <span className="special-text price">From $299</span>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 categories-block">
                                <div className="categories-block-one">
                                    <div className="title-box">
                                        <h3><Link href="/">Romance Routes</Link></h3>
                                    </div>
                                    <figure className="image-box"><Image src="/assets/images/resource/categories-8.png" alt="Image" width={270} height={298} priority /></figure>
                                    <div className="lower-content">
                                        <p>10+ Destinations</p>
                                        <span className="special-text price">From $140</span>
                                        <div className="link"><Link href="/"><i className="flaticon-arrow"></i></Link></div>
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
