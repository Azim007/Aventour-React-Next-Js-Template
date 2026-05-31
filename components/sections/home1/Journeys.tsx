
import Image from "next/image";
import Link from "next/link";

export default function Journeys_Section() {

  return (
    <>
        <section className="journeys-section sec-pad bg-color-1">
            <div className="pattern-layer float-bob-x" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Personalized Journeys</span></div>
                    <h2>Personal Travel, Memorable <br />Experiences</h2>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                        <div className="image-box">
                            <div className="image-shape float-bob-y" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                            <figure className="image image-1"><Image src="/assets/images/resource/journeys-1.jpg" alt="Image" width={360} height={380} priority /></figure>
                            <figure className="image image-2"><Image src="/assets/images/resource/journeys-2.jpg" alt="Image" width={278} height={364} priority /></figure>
                            <figure className="image image-3"><Image src="/assets/images/resource/journeys-3.jpg" alt="Image" width={338} height={244} priority /></figure>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                        <div className="content-box">
                            <div className="text-box">
                                <p>Travel is more than seeing places — it&apos;s about making memories that last. Whether you&apos;re dreaming of beaches, culture, wildlife, or romance, our experts are here to plan your perfect trip.</p>
                            </div>
                            <div className="single-item">
                                <div className="title-box p_relative clearfix">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                    <h3>Made for Small Groups</h3>
                                    <div className="icon-box"><Image src="/assets/images/icons/icon-6.png" alt="Icon" width={50} height={50} priority /></div>
                                </div>
                                <div className="inner-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/resource/journeys-4.jpg)" }}></div>
                                    <p>Explore freely with personalized routes and private service.</p>
                                    <ul className="list clearfix">
                                        <li><Image src="/assets/images/icons/icon-8.png" alt="Icon" width={14} height={18} priority /><span>Handpicked boutique stays</span></li>
                                        <li><Image src="/assets/images/icons/icon-8.png" alt="Icon" width={14} height={18} priority /><span>Private transportation</span></li>
                                    </ul>
                                    <div className="link-box light"><Link href="/"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
                                </div>
                            </div>
                            <div className="single-item">
                                <div className="title-box p_relative clearfix">
                                    <div className="icon-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                    <h3>Private Travel Made Easy</h3>
                                    <div className="icon-box"><Image src="/assets/images/icons/icon-7.png" alt="Icon" width={55} height={47} priority /></div>
                                </div>
                                <div className="inner-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/resource/journeys-5.jpg)" }}></div>
                                    <p>Tailored trips that fit your pace, style, and comfort.</p>
                                    <ul className="list clearfix">
                                        <li><Image src="/assets/images/icons/icon-8.png" alt="Icon" width={14} height={18} priority /><span>Luxury Stays & Handpicked Hotels</span></li>
                                        <li><Image src="/assets/images/icons/icon-8.png" alt="Icon" width={14} height={18} priority /><span>Flexible Travel Dates & Pace</span></li>
                                    </ul>
                                    <div className="link-box light"><Link href="/"><span>Read More</span><i className="flaticon-arrow"></i></Link></div>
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
