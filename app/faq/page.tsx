'use client';
import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

export default function Faq_Page() {

    // Optional: activate accordion behavior without jQuery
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
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Questions & Answers" breadcrumbTitleTwo="About" breadcrumbTitleThree="Faq&apos;s">
                <section className="faq-page-section sec-pad-3">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                                <div className="sidebar-content">
                                    <ul className="faq-category clearfix mb_30">
                                        <li><Link href="/faq">General Questions</Link></li>
                                        <li><Link href="/faq">Booking & Payments</Link></li>
                                        <li><Link href="/faq">Travel Preparation</Link></li>
                                        <li><Link href="/faq">During the Trip</Link></li>
                                        <li><Link href="/faq">Family & Group Travel</Link></li>
                                    </ul>
                                    <div className="faq-sidebar text-center">
                                        <div className="inner-box">
                                            <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Image" width={44} height={40} priority /></div>
                                            <h3>Let us guide you—reach out anytime.</h3>
                                            <Link href="mailto:sendurqueries@example.com">sendurqueries@example.com</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                                <div className="faq-content">
                                    <ul className="accordion-box accordion-style-one">
                                        <li className="accordion block active-block">
                                            <div className="acc-btn active">
                                                <div className="icon-box"><i className="flaticon-plus"></i></div>
                                                <h4>How do I book a tour?</h4>
                                            </div>
                                            <div className="acc-content current">
                                                <div className="text">
                                                    <p>You can book directly through our website by selecting your preferred tour and dates, then following the secure checkout process.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="flaticon-plus"></i></div>
                                                <h4>Can I customize my itinerary?</h4>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>You can book directly through our website by selecting your preferred tour and dates, then following the secure checkout process.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="flaticon-plus"></i></div>
                                                <h4>Are flights included?</h4>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>You can book directly through our website by selecting your preferred tour and dates, then following the secure checkout process.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="flaticon-plus"></i></div>
                                                <h4>How many people are in a group tour?</h4>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>You can book directly through our website by selecting your preferred tour and dates, then following the secure checkout process.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="flaticon-plus"></i></div>
                                                <h4>Can I pay in installments?</h4>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>You can book directly through our website by selecting your preferred tour and dates, then following the secure checkout process.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="flaticon-plus"></i></div>
                                                <h4>What is your cancellation policy?</h4>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>You can book directly through our website by selecting your preferred tour and dates, then following the secure checkout process.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="flaticon-plus"></i></div>
                                                <h4>How long does it take to process a refund?</h4>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>You can book directly through our website by selecting your preferred tour and dates, then following the secure checkout process.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="flaticon-plus"></i></div>
                                                <h4>Is travel insurance included?</h4>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>You can book directly through our website by selecting your preferred tour and dates, then following the secure checkout process.</p>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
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
