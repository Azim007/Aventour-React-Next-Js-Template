
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

export default function Destination_Page_Four() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Tripe Vibes" breadcrumbTitleTwo="Destinations" breadcrumbTitleThree="Tripe Vibes">
                <section className="vibes-section pt_110">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-3 col-md-6 col-sm-12 vibes-block">
                                <div className="vibes-block-one">
                                    <div className="title-text"><h3><Link href="/index-3">Adventure Lite</Link></h3></div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/vibes-1.jpg" alt="Image" width={270} height={422} priority /></figure>
                                        <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                    <span className="text">25+ Destinations</span>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 vibes-block">
                                <div className="vibes-block-one">
                                    <div className="title-text"><h3><Link href="/index-3">Island Vibes</Link></h3></div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/vibes-2.jpg" alt="Image" width={270} height={422} priority /></figure>
                                        <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                    <span className="text">10+ Destinations</span>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 vibes-block">
                                <div className="vibes-block-one">
                                    <div className="title-text"><h3><Link href="/index-3">City Breaks</Link></h3></div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/vibes-3.jpg" alt="Image" width={270} height={422} priority /></figure>
                                        <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                    <span className="text">32+ Destinations</span>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 vibes-block">
                                <div className="vibes-block-one">
                                    <div className="title-text"><h3><Link href="/index-3">Wildlife Trails</Link></h3></div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/vibes-4.jpg" alt="Image" width={270} height={422} priority /></figure>
                                        <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                    <span className="text">18+ Destinations</span>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 vibes-block">
                                <div className="vibes-block-one">
                                    <div className="title-text"><h3><Link href="/index-3">Historic Corners</Link></h3></div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/vibes-5.jpg" alt="Image" width={270} height={422} priority /></figure>
                                        <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                    <span className="text">32+ Destinations</span>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 vibes-block">
                                <div className="vibes-block-one">
                                    <div className="title-text"><h3><Link href="/index-3">Hike & Chill</Link></h3></div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/vibes-6.jpg" alt="Image" width={270} height={422} priority /></figure>
                                        <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                    <span className="text">18+ Destinations</span>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 vibes-block">
                                <div className="vibes-block-one">
                                    <div className="title-text"><h3><Link href="/index-3">Spiritual Paths</Link></h3></div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/vibes-7.jpg" alt="Image" width={270} height={422} priority /></figure>
                                        <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                    <span className="text">25+ Destinations</span>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 vibes-block">
                                <div className="vibes-block-one">
                                    <div className="title-text"><h3><Link href="/index-3">Romance Routes</Link></h3></div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/vibes-8.jpg" alt="Image" width={270} height={422} priority /></figure>
                                        <div className="link"><Link href="/index-3"><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                    <span className="text">10+ Destinations</span>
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
