import Image from "next/image";
import Link from "next/link";

export default function Categories_Section() {

  return (
    <>
        <section className="categories-section pt_110">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/categories-bg.jpg)" }}></div>
            <div className="shape float-bob-y" style={{ backgroundImage: "url(/assets/images/shape/shape-3.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title light">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Tour Categories</span></div>
                    <h2>Choose Your Travel Style</h2>
                    <p className="mt_12">Adventure, luxury, culture — your choice, your way.</p>
                    <div className="link-box light"><Link href="/destination-2"><span>View All Categories</span><i className="flaticon-arrow"></i></Link></div>
                </div>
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
                </div>
            </div>
        </section>
    </>
  )
}
