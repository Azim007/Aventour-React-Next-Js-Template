'use client'
import { logger } from "@/lib/logger";
import { useState } from "react";
import Image from "next/image";
import CustomSelect from "@/components/elements/CustomSelect";
import Link from "next/link";

export default function Banner() {

    const options = [
        { value: "0", label: "Destination" },
        { value: "1", label: "Adventure Lite" },
        { value: "2", label: "Island Vibes" },
        { value: "3", label: "City Breaks" },
        { value: "4", label: "Wildlife Trails" },
    ];

    const options2 = [
        { value: "0", label: "1 People" },
        { value: "1", label: "2 People" },
        { value: "2", label: "3 People" },
        { value: "3", label: "4 People" },
        { value: "4", label: "5 People" },
    ];

    const handleSelectChange = (value: string) => {
        logger.log("Selected value:", value);
    };

    const [date, setDate] = useState("");

  return (
    <>
        <section className="banner-style-two">
            <div className="outer-container clearfix">
                <div className="left-column">
                    <div className="left-content centred">
                        <div className="icon-box"><i className="flaticon-traveller"></i></div>
                        <h3>Discover the World with Us</h3>
                        <h2>Tailored Trips for <br />Curious <span className="special-text">World Travelers</span></h2>
                        <p>Carefully designed tours that match your interests, pace, and <br />curiosity—wherever in the world you go.</p>
                        <div className="btn-box">
                            <Link href="/index-2" className="theme-btn"><span>See Adventures</span><i className="flaticon-arrow"></i></Link>
                            <div className="download-btn"><span>Download</span><Link href="/index-2"><Image src="/assets/images/icons/icon-25.png" alt="Icon" width={17} height={18} priority /></Link><Link href="/index-2"><Image src="/assets/images/icons/icon-26.png" alt="Icon" width={18} height={18} priority /></Link></div>
                        </div>
                    </div>
                </div>
                <div className="right-column">
                    <div className="right-content">
                        <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-4.jpg)" }}></div>
                        <div className="booking-form">
                            <form action="/index-2" method="post" className="clearfix">
                                <div className="form-group">
                                    <div className="select-box">
                                        <CustomSelect options={options} placeholder="Destination" onChange={handleSelectChange} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <div className="icon"><Image src="/assets/images/icons/icon-5.png" alt="Image" width={12} height={14} priority /></div>
                                    <input type="date" id="date" name="date" placeholder="dd-mm-yyyy" className="form-control" value={date} onChange={(e) => setDate(e.target.value)}/>
                                </div>
                                <div className="form-group">
                                    <div className="select-box">
                                        <div className="select-box">
                                            <CustomSelect options={options2} placeholder="1 People" onChange={handleSelectChange} />
                                        </div>
                                    </div>
                                </div>
                                <div className="message-btn">
                                    <button type="submit"><i className="flaticon-arrow"></i></button>
                                </div>
                            </form>
                        </div>
                        <ul className="image-list">
                            <li><Image src="/assets/images/resource/clients-1.png" alt="Image" width={50} height={50} priority /></li>
                            <li><Image src="/assets/images/resource/clients-2.png" alt="Image" width={50} height={50} priority /></li>
                            <li><Image src="/assets/images/resource/clients-3.png" alt="Image" width={50} height={50} priority /></li>
                            <li><Image src="/assets/images/resource/clients-4.png" alt="Image" width={50} height={50} priority /></li>
                        </ul>
                        <p><span className="pr_8">4.9</span><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><span className="pl_8">Based on 5k Traveler Reviews</span></p>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
