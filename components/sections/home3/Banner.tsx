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
        <section className="banner-style-three centred">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-5.jpg)" }}></div>
            <div className="auto-container">
                <h2>Find Your Perfect Escape</h2>
                <div className="content-box">
                    <p>Escape the ordinary with personalized trips designed just for <br />your style, pace, and dreams.</p>
                    <div className="btn-box"><Link href="/index-3" className="theme-btn"><span>View Top Packages</span><i className="flaticon-arrow"></i></Link></div>
                    <figure className="image-box"><Image src="/assets/images/banner/banner-image-1.jpg" alt="Image" width={1070} height={370} priority /></figure>
                    <div className="booking-form">
                        <form action="/index-3" method="post" className="clearfix">
                            <div className="form-group">
                                <div className="select-box">
                                    <CustomSelect options={options} placeholder="Destination" onChange={handleSelectChange} />
                                </div>
                            </div>
                            <div className="form-group">
                                <div className="icon"><Image src="/assets/images/icons/icon-5.png" alt="Icon" width={12} height={14} priority /></div>
                                <input type="date" id="date" name="date" placeholder="dd-mm-yyyy" className="form-control" value={date} onChange={(e) => setDate(e.target.value)}/>
                            </div>
                            <div className="form-group">
                                <div className="select-box">
                                    <CustomSelect options={options2} placeholder="1days - 3 days" onChange={handleSelectChange} />
                                </div>
                            </div>
                            <div className="form-group">
                                <div className="select-box">
                                    <CustomSelect options={options3} placeholder="1 People" onChange={handleSelectChange} />
                                </div>
                            </div>
                            <div className="message-btn">
                                <button type="submit" className="theme-btn"><span>Search</span><i className="flaticon-arrow"></i></button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
