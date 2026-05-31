"use client";
import { logger } from "@/lib/logger";
import Image from "next/image";
import Link from "next/link"
import CustomSelect from "@/components/elements/CustomSelect";

export default function Footer3(){

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const options = [
        { value: "0", label: "En" },
        { value: "1", label: "Ch" },
        { value: "2", label: "Sp" },
        { value: "3", label: "Tu" },
        { value: "4", label: "Jp" },
    ];

    const handleSelectChange = (value: string) => {
        logger.log("Selected value:", value);
    };

    return(
        <>
        <footer className="footer-style-three centred">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/footer-bg.jpg)" }}></div>
            <div className="auto-container">
                <div className="footer-top">
                    <span className="special-text">Ready to</span>
                    <h1>Book <span>& Go</span></h1>
                    <div className="content-box">
                        <div className="text-box">
                            <p>Lock in your next adventure.</p>
                            <Link href="/index-3" className="theme-btn"><span>Book Your Tour</span><i className="flaticon-arrow"></i></Link>
                            <div className="phone"><Image src="/assets/images/icons/icon-62.png" alt="Icon" width={20} height={18} priority /><span>Talk to Us</span> <Link href="tel:+80045678901">+800 45 6789 01</Link></div>
                        </div>
                        <figure className="image image-1"><Image src="/assets/images/resource/footer-10.png" alt="Image" width={208} height={212} priority /></figure>
                        <figure className="image image-2"><Image src="/assets/images/resource/footer-11.jpg" alt="Image" width={208} height={212} priority /></figure>
                    </div>
                    <figure className="footer-logo"><Link href="/index-3"><Image src="/assets/images/logo-2.png" alt="Logo" width={249} height={48} priority /></Link></figure>
                </div>
                <div className="footer-bottom">
                    <ul className="footer-menu">
                        <li><Link href="/tour">Tour Packages</Link></li>
                        <li><Link href="/destination-1">Destinations</Link></li>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/blog">Blog</Link></li>
                        <li><Link href="/contact">Contact Us</Link></li>
                        <li><Link href="/faq">Faq&apos;s</Link></li>
                        <li><Link href="/index-3">Testimonials</Link></li>
                        <li><Link href="/index-3">Terms & Conditions</Link></li>
                    </ul>
                    <div className="bottom-inner">
                        <div className="language-box">
                            <div className="icon"><Image src="/assets/images/icons/icon-23.png" alt="Icon" width={24} height={24} priority /></div>
                            <span className="text">Lang:</span>
                            <div className="select-box">
                                <CustomSelect options={options} placeholder="En" onChange={handleSelectChange} />
                            </div>
                        </div>
                        <div className="copyright">
                            <p>Copyrights &copy; <Link href="/index-3">Aventour</Link> {new Date().getFullYear()}, All rights reserved.</p>
                            <ul className="social-box">
                                <li><Link href="/index-3"><i className="flaticon-instagram-logo"></i></Link></li>
                                <li><Link href="/index-3"><i className="flaticon-twitter"></i></Link></li>
                                <li><Link href="/index-3"><i className="flaticon-youtube"></i></Link></li>
                                <li><Link href="/index-3"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                            </ul>
                        </div>
                        <a className="scroll-to-target" href="#top" onClick={handleClick}><span>Back to Top</span><i className="flaticon-up-arrow"></i></a>
                    </div>
                </div>
            </div>
        </footer>
        </>
    )
}