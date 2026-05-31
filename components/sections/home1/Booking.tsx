'use client'
import { logger } from "@/lib/logger";
import { useState } from "react";
import Image from "next/image";
import CustomSelect from "@/components/elements/CustomSelect";
import RoundTextScript from "@/components/elements/CircleText";

export default function Booking_Section() {

    const options = [
        { value: "0", label: "Destination" },
        { value: "1", label: "Adventure Lite" },
        { value: "2", label: "Island Vibes" },
        { value: "3", label: "City Breaks" },
        { value: "4", label: "Wildlife Trails" },
    ];

    const options2 = [
        { value: "0", label: "1days - 3 days" },
        { value: "1", label: "2days - 4 days" },
        { value: "2", label: "3days - 5 days" },
        { value: "3", label: "6days - 7 days" },
        { value: "4", label: "Others" },
    ];

    const options3 = [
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
        <section className="booking-section sec-pad">
            <RoundTextScript />
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-1.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Let&apos;s Go!</span></div>
                    <h2>Find the Right Tour for You</h2>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-3 col-md-6 col-sm-12 customer-column">
                        <div className="inner-box mr_50">
                            <div className="customer-box mb_110">
                                <span className="special-text">80+</span>
                                <ul className="image-list">
                                    <li><Image src="/assets/images/resource/customer-1.png" alt="Image" width={58} height={58} priority /></li>
                                    <li><Image src="/assets/images/resource/customer-2.png" alt="Image" width={58} height={58} priority /><i className="flaticon-route"></i></li>
                                    <li><Image src="/assets/images/resource/customer-3.png" alt="Image" width={58} height={58} priority /></li>
                                </ul>
                                <p> Handpicked Tour Packages</p>
                            </div>
                            <div className="rotate-box">
                                <span id="curve_text_1" className="curve-text">Experience travel the Aventour way.</span>
                                <figure className="image"><Image src="/assets/images/resource/rotate-1.png" alt="Image" width={120} height={120} priority /></figure>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 form-column">
                        <div className="booking-form">
                            <form action="/" method="post">
                                <div className="row clearfix">
                                    <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                        <div className="form-group">
                                            <label>Where do you want to go?</label>
                                            <div className="select-box">
                                                <CustomSelect options={options} placeholder="Destination" onChange={handleSelectChange} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="form-group">
                                            <div className="icon"><Image src="/assets/images/icons/icon-5.png" alt="Image" width={12} height={14} priority /></div>
                                            <label htmlFor="date" className="form-label">Date</label>
                                            <input
                                                type="date"
                                                id="date"
                                                name="date"
                                                placeholder="dd-mm-yyyy"
                                                className="form-control"
                                                value={date}
                                                onChange={(e) => setDate(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="form-group">
                                            <label>Duration</label>
                                            <div className="select-box">
                                                <CustomSelect options={options2} placeholder="1days - 3 days" onChange={handleSelectChange} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                        <div className="form-group">
                                            <label>Number of Travelers</label>
                                            <div className="select-box">
                                                <CustomSelect options={options3} placeholder="1 People" onChange={handleSelectChange} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                        <div className="message-btn">
                                            <button type="submit" className="theme-btn"><span>Search Tours </span><i className="flaticon-arrow"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 customer-column">
                        <div className="inner-box ml_50">
                            <figure className="image mb_65 mt_20 clearfix p_relative"><Image src="/assets/images/resource/travel-1.png" alt="Image" width={250} height={198} priority /></figure>
                            <div className="customer-box">
                                <span className="special-text">80+</span>
                                <ul className="image-list">
                                    <li><Image src="/assets/images/resource/customer-1.png" alt="Image" width={58} height={58} priority /></li>
                                    <li><Image src="/assets/images/resource/customer-2.png" alt="Image" width={58} height={58} priority /><i className="flaticon-route"></i></li>
                                    <li><Image src="/assets/images/resource/customer-3.png" alt="Image" width={58} height={58} priority /></li>
                                </ul>
                                <p> Handpicked Tour Packages</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
