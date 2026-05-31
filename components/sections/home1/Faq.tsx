'use client';
import { useEffect } from "react";

import Image from "next/image";
import Link from "next/link";

export default function Faq_Section() {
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
        <section className="faq-section sec-pad">
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Faq&apos;s</span></div>
                    <h2>Frequently Asked Questions</h2>
                    <p className="mt_12">Travel planning has never been easier.</p>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-8 col-md-12 accordion-column">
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
                        </ul>
                    </div>
                    <div className="col-lg-4 col-md-12 sidebar-column">
                        <div className="faq-sidebar text-center">
                            <div className="inner-box">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Image" width={44} height={40} priority /></div>
                                <h3>Let us guide you—reach out anytime.</h3>
                                <Link href="mailto:sendurqueries@example.com">sendurqueries@example.com</Link>
                            </div>
                            <p>Got more questions? Find answers <br />on our FAQ page</p>
                            <Link href="/faq" className="theme-btn"><span>Read All Faq&apos;s</span><i className="flaticon-arrow"></i></Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
  );
}
