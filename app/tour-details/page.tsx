'use client'
import { logger } from "@/lib/logger";
import { useState } from "react";
import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";
import CustomSelect from "@/components/elements/CustomSelect";

export default function Tour_Details() {

    const options = [
        { value: "0", label: "1 People" },
        { value: "1", label: "2 People" },
        { value: "2", label: "3 People" },
        { value: "3", label: "4 People" },
        { value: "4", label: "5 People" },
    ];

    const options2 = [
        { value: "0", label: "Adventure Lite" },
        { value: "1", label: "Island Vibes" },
        { value: "2", label: "City Breaks" },
        { value: "3", label: "Wildlife Trails" },
    ];

    const handleSelectChange = (value: string) => {
        logger.log("Selected value:", value);
    };

    const [date, setDate] = useState("");

    // tab
    const [activeTab, setActiveTab] = useState("tab-1");


    // Optional: activate accordion behavior without jQuery
    const [activeAccordion, setActiveAccordion] = useState(0);

    useEffect(() => {
        const accBtns = document.querySelectorAll<HTMLDivElement>(".acc-btn");

        accBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const parent = btn.closest(".accordion.block");
            const content = parent?.querySelector(".acc-content");

            // close all
            document.querySelectorAll(".accordion.block").forEach((block) => {
            block.classList.remove("active-block");
            block
                .querySelector(".acc-btn")
                ?.classList.remove("active");
            (block.querySelector(".acc-content") as HTMLElement)?.classList.remove("current");
            });

            // open selected
            if (parent && content) {
            parent.classList.add("active-block");
            btn.classList.add("active");
            content.classList.add("current");
            }
        });
        });

        return () => {
        accBtns.forEach((btn) => {
            btn.replaceWith(btn.cloneNode(true)); // remove event listeners cleanly
        });
        };
    }, []);
    

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Sunset & Spice Retreat" breadcrumbTitleTwo="Trip Plans" breadcrumbTitleThree="Single Package">
                <section className="tour-details sec-pad-3">
                    <div className="auto-container">
                        <div className="tabs-box">
                            <ul className="tab-btns tab-buttons">
                                <li className={`tab-btn ${activeTab === "tab-1" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-1")}><span>Overview</span><i className="flaticon-up-arrow"></i></li>
                                <li className={`tab-btn ${activeTab === "tab-2" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-2")}><span>Itinerary</span><i className="flaticon-up-arrow"></i></li>
                                <li className={`tab-btn ${activeTab === "tab-3" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-3")}><span>Includes & Excludes</span><i className="flaticon-up-arrow"></i></li>
                                <li className={`tab-btn ${activeTab === "tab-4" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-4")}><span>Faq&apos;s</span><i className="flaticon-up-arrow"></i></li>
                                <li className={`tab-btn ${activeTab === "tab-5" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-5")}><span>Enquiry</span><i className="flaticon-up-arrow"></i></li>
                            </ul>
                            <div className="title-box">
                                <div className="title-text">
                                    <div className="location"><i className="flaticon-location"></i><span>Bali, Indonesia</span></div>
                                    <h2>Sunset & Spice Retreat</h2>
                                </div>
                                <div className="other-text">
                                    <div className="duration-box">
                                        <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                                        <div className="text-box">
                                            <span>Duration</span>
                                            <p>7 Days - 6 Nights</p>
                                        </div>
                                    </div>
                                    <div className="rating"><i className="flaticon-star">&nbsp;4.6</i><span>244 Reviews</span></div>
                                </div>
                            </div>
                            <div className="row clearfix">
                                <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                                    <div className="tabs-content">
                                        {activeTab === "tab-1" && (
                                        <div className="tab active-tab" id="tab-1">
                                            <div className="overview-content">
                                                <figure className="image-box"><Image src="/assets/images/resource/tour-1.jpg" alt="Image" width={770} height={500} priority /></figure>
                                                <p>Experience the perfect blend of relaxation and cultural flavor on this 7-day journey through sun-kissed beaches, vibrant markets, and aromatic spice plantations. From golden sunsets by the sea to hands-on culinary adventures, the Sunset & Spice Retreat is designed for travelers who crave beauty, balance, and a taste of local life.</p>
                                                <ul className="list-item clearfix">
                                                    <li><div className="icon"><Image src="/assets/images/icons/icon-65.png" alt="Icon" width={24} height={19} priority /></div><span>Tour Type</span><span>Small Group</span></li>
                                                    <li><div className="icon"><Image src="/assets/images/icons/icon-66.png" alt="Icon" width={22} height={16} priority /></div><span>Departure Location</span><span>NRI Airport (Denpasar, Bali)</span></li>
                                                    <li><div className="icon"><Image src="/assets/images/icons/icon-67.png" alt="Icon" width={22} height={19} priority /></div><span>Return Location</span><span>NRI Airport (Denpasar, Bali)</span></li>
                                                    <li><div className="icon"><Image src="/assets/images/icons/icon-68.png" alt="Icon" width={22} height={22} priority /></div><span>Departure Dates</span><span>Weekly - Every Sunday</span></li>
                                                    <li><div className="icon"><Image src="/assets/images/icons/icon-69.png" alt="Icon" width={22} height={22} priority /></div><span>Accommodation</span><span>5-star boutique hotels</span></li>
                                                    <li><div className="icon"><Image src="/assets/images/icons/icon-70.png" alt="Icon" width={20} height={25} priority /></div><span>Meals Included</span><span>Three meals a day included</span></li>
                                                    <li><div className="icon"><Image src="/assets/images/icons/icon-71.png" alt="Icon" width={22} height={20} priority /></div><span>Transportation</span><span>Air-conditioned private vehicle with driver</span></li>
                                                    <li><div className="icon"><Image src="/assets/images/icons/icon-72.png" alt="Icon" width={20} height={23} priority /></div><span>Minimum Age</span><span>12 years</span></li>
                                                </ul>
                                            </div>
                                        </div>
                                        )}
                                        {activeTab === "tab-2" && (
                                        <div className="tab active-tab" id="tab-2">
                                            <div className="itinerary-content">
                                                <div className="single-item">
                                                    <h2>Tour Itinerary</h2>
                                                    <div className="inner-box">
                                                        <figure className="image-box"><Image src="/assets/images/resource/itinerary-1.jpg" alt="Image" width={150} height={150} priority /></figure>
                                                        <div className="content-box">
                                                            <span className="date">Day 1 <br />27 Aug, 2025</span>
                                                            <h3>Arrival in Bali - Welcome <br />& Relax</h3>
                                                            <ul className="list-item clearfix">
                                                                <li>Arrive at NRI Airport</li>
                                                                <li>Meet & greet by our local representative</li>
                                                                <li>Private transfer to your hotel</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="single-item">
                                                    <div className="inner-box">
                                                        <figure className="image-box"><Image src="/assets/images/resource/itinerary-2.jpg" alt="Image" width={150} height={150} priority /></figure>
                                                        <div className="content-box">
                                                            <span className="date">Day 2 <br />28 Aug, 2025</span>
                                                            <h3>Beachside Yoga & Tanah <br />Lot Sunset</h3>
                                                            <ul className="list-item clearfix">
                                                                <li>Morning beach yoga session</li>
                                                                <li>Breakfast at the hotel</li>
                                                                <li>Free time or optional spa treatment</li>
                                                                <li>Late afternoon visit to Tanah Lot Temple</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="link-box">
                                                    <Link href="/tour-details"><span>See the Full Journey</span><i className="flaticon-arrow"></i></Link>
                                                </div>
                                            </div>
                                        </div>
                                        )}
                                        {activeTab === "tab-3" && (
                                        <div className="tab active-tab" id="tab-3">
                                            <div className="includes-content">
                                                <div className="single-item">
                                                    <div className="title-text">
                                                        <h2>Tour <span>Includes</span></h2>
                                                        <p>Items covered in the package.</p>
                                                    </div>
                                                    <div className="list-text">
                                                        <ul className="list-item">
                                                            <li><i className="flaticon-check"></i><span>6 night accommodation</span></li>
                                                            <li><i className="flaticon-check"></i><span>Daily meals</span></li>
                                                            <li><i className="flaticon-check"></i><span>Airport pickup and drop-of</span></li>
                                                            <li><i className="flaticon-check"></i><span>All ground transportation</span></li>
                                                        </ul>
                                                    </div>
                                                </div>
                                                <div className="single-item">
                                                    <div className="title-text">
                                                        <h2>Tour <span>Excludes</span></h2>
                                                        <p>Items not covered in the package.</p>
                                                    </div>
                                                    <div className="list-text">
                                                        <ul className="list-item">
                                                            <li><i className="flaticon-failed light"></i><span>International airfare</span></li>
                                                            <li><i className="flaticon-failed light"></i><span>Visa fees</span></li>
                                                            <li><i className="flaticon-failed light"></i><span>Travel insurance</span></li>
                                                            <li><i className="flaticon-failed light"></i><span>Personal expenses</span></li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        )}
                                        {activeTab === "tab-4" && (
                                        <div className="tab active-tab" id="tab-4">
                                            <div className="faq-content">
                                                <h2>Frequently Asked Questions</h2>

                                                <ul className="accordion-box accordion-style-one">

                                                    <li className={`accordion block ${activeAccordion === 0 ? "active-block" : ""}`}>
                                                        <div
                                                            className={`acc-btn ${activeAccordion === 0 ? "active" : ""}`}
                                                            onClick={() => setActiveAccordion(activeAccordion === 0 ? -1 : 0)}
                                                        >
                                                            <div className="icon-box">
                                                                <i className="flaticon-plus"></i>
                                                            </div>
                                                            <h4>How do I book a tour?</h4>
                                                        </div>

                                                        <div className={`acc-content ${activeAccordion === 0 ? "current" : ""}`}>
                                                            <div className="text">
                                                                <p>
                                                                    You can book directly through our website by selecting your preferred tour and dates, then following the secure checkout process.
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </li>

                                                    <li className={`accordion block ${activeAccordion === 1 ? "active-block" : ""}`}>
                                                        <div
                                                            className={`acc-btn ${activeAccordion === 1 ? "active" : ""}`}
                                                            onClick={() => setActiveAccordion(activeAccordion === 1 ? -1 : 1)}
                                                        >
                                                            <div className="icon-box">
                                                                <i className="flaticon-plus"></i>
                                                            </div>
                                                            <h4>Can I customize my itinerary?</h4>
                                                        </div>

                                                        <div className={`acc-content ${activeAccordion === 1 ? "current" : ""}`}>
                                                            <div className="text">
                                                                <p>
                                                                    Yes, we offer customizable tour options based on your preferences and schedule.
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </li>

                                                    <li className={`accordion block ${activeAccordion === 2 ? "active-block" : ""}`}>
                                                        <div
                                                            className={`acc-btn ${activeAccordion === 2 ? "active" : ""}`}
                                                            onClick={() => setActiveAccordion(activeAccordion === 2 ? -1 : 2)}
                                                        >
                                                            <div className="icon-box">
                                                                <i className="flaticon-plus"></i>
                                                            </div>
                                                            <h4>Are flights included?</h4>
                                                        </div>

                                                        <div className={`acc-content ${activeAccordion === 2 ? "current" : ""}`}>
                                                            <div className="text">
                                                                <p>
                                                                    International airfare is not included unless specifically mentioned in the package details.
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </li>

                                                    <li className={`accordion block ${activeAccordion === 3 ? "active-block" : ""}`}>
                                                        <div
                                                            className={`acc-btn ${activeAccordion === 3 ? "active" : ""}`}
                                                            onClick={() => setActiveAccordion(activeAccordion === 3 ? -1 : 3)}
                                                        >
                                                            <div className="icon-box">
                                                                <i className="flaticon-plus"></i>
                                                            </div>
                                                            <h4>How many people are in a group tour?</h4>
                                                        </div>

                                                        <div className={`acc-content ${activeAccordion === 3 ? "current" : ""}`}>
                                                            <div className="text">
                                                                <p>
                                                                    Most group tours include 8-15 travelers for a more personalized experience.
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </li>

                                                </ul>
                                            </div>
                                        </div>
                                        )}
                                        {activeTab === "tab-5" && (
                                        <div className="tab active-tab" id="tab-5">
                                            <div className="booking-form">
                                                <h2>Enquire About This Tour</h2>
                                                <form action="/tour-details" method="post">
                                                    <div className="row clearfix">
                                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                                            <div className="form-group">
                                                                <label>First Name</label>
                                                                <input type="text" name="fname" placeholder="First name" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                                            <div className="form-group">
                                                                <label>Last name</label>
                                                                <input type="text" name="lname" placeholder="Last name" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                                            <div className="form-group">
                                                                <label>Email</label>
                                                                <input type="email" name="email" placeholder="Enter email address" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                                            <div className="form-group">
                                                                <label>Phone</label>
                                                                <input type="text" name="phone" placeholder="Your ph num" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                                            <div className="form-group">
                                                                <label>Subject</label>
                                                                <div className="select-box">
                                                                    <CustomSelect options={options2} placeholder="Tour inquiry" onChange={handleSelectChange} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                                            <div className="form-group">
                                                                <label>Message</label>
                                                                <textarea name="message" placeholder="Message goes here"></textarea>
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
                                        )}
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                                    <div className="tour-sidebar">
                                        <div className="package-widget mb_30">
                                            <span className="text">Price</span>
                                            <h3 className="special-text">$849<span> / Traveler</span></h3>
                                            <div className="booking-form">
                                                <form action="/tour-details" method="post">
                                                    <div className="form-group">
                                                        <label>Number of Travelers</label>
                                                        <div className="select-box">
                                                            <CustomSelect options={options} placeholder="1 People days" onChange={handleSelectChange} />
                                                        </div>
                                                    </div>
                                                    <div className="form-group">
                                                        <div className="icon"><Image src="/assets/images/icons/icon-5.png" alt="Icon" width={12} height={14} priority /></div>
                                                        <label>Date</label>
                                                        <input type="date" id="date" name="date" placeholder="dd-mm-yyyy" className="form-control" value= {date} onChange={(e) => setDate(e.target.value)} />
                                                    </div>
                                                    <div className="message-btn">
                                                        <button type="submit" className="theme-btn"><span>Check Availabiity </span><i className="flaticon-arrow"></i></button>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                        <div className="contact-widget mb_30">
                                            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/resource/sidebar-1.jpg)" }}></div>
                                            <h4>Aventour</h4>
                                            <h3>Traveler&apos;s Guide Corner.</h3>
                                            <p>Plan smarter. Travel better.</p>
                                            <div className="inner-box">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-73.png" alt="Icon" width={24} height={24} priority /></div>
                                                <div className="inner">
                                                    <span className="text">Still deciding where to travel?</span>
                                                    <Link href="tel:+80045678901">+800 45 6789 01</Link>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="share-box">
                                            <Link href="/tour-details"><i className="fas fa-share-alt"></i><span>Share This Tour</span></Link>
                                        </div>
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
