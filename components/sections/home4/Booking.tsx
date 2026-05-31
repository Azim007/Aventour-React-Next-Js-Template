'use client'
import { logger } from "@/lib/logger";
import { useState } from "react";
import Image from "next/image";
import CustomSelect from "@/components/elements/CustomSelect";

export default function Booking_Section() {

    const options = [
        { value: "0", label: "Adventure Lite" },
        { value: "1", label: "Island Vibes" },
        { value: "2", label: "City Breaks" },
        { value: "3", label: "Wildlife Trails" },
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
        <section className="booking-style-two">
            <div className="auto-container">
                <div className="inner-container">
                    <div className="row clearfix">
                        <div className="col-lg-8 col-md-12 col-sm-12 form-column">
                            <div className="booking-form">
                                <form action="/" method="post">
                                    <div className="row clearfix">
                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                            <div className="form-group">
                                                <label>Where&nbsp;to?</label>
                                                <div className="select-box">
                                                    <CustomSelect options={options} placeholder="city, country, or region..." onChange={handleSelectChange} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                            <div className="big-column p_relative pr_70">
                                                <div className="row clearfix">
                                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                                        <div className="form-group">
                                                            <div className="icon"><Image src="/assets/images/icons/icon-5.png" alt="Image" width={12} height={14} priority /></div>
                                                            <label htmlFor="date" className="form-label">Date</label>
                                                            <input type="date" id="date" name="date" placeholder="dd-mm-yyyy" className="form-control" value={date} onChange={(e) => setDate(e.target.value)}/>
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                                        <div className="form-group">
                                                            <label>Travelers?</label>
                                                            <div className="select-box">
                                                                <CustomSelect options={options2} placeholder="1 People" onChange={handleSelectChange} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="message-btn p_absolute t_0 r_0">
                                                    <button type="submit"><i className="flaticon-arrow"></i></button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 award-block">
                            <div className="award-block-one centred">
                                <div className="award-image"><Image src="/assets/images/icons/award-3.png" alt="Award" width={220} height={80} priority /></div>
                                <ul className="rating-box">
                                    <li><span>4.9</span></li>
                                    <li><i className="flaticon-star"></i></li>
                                    <li><i className="flaticon-star"></i></li>
                                    <li><i className="flaticon-star"></i></li>
                                    <li><i className="flaticon-star"></i></li>
                                    <li><i className="flaticon-star"></i></li>
                                </ul>
                                <p>Based on 5k Traveler Reviews</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
