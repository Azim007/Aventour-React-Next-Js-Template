
import Image from "next/image";
import Link from "next/link";

export default function Cta_Section() {

  return (
    <>
        <section className="cta-section">
            <div className="bg-color-1 bg-color"></div>
            <div className="auto-container">
                <div className="inner-container">
                    <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/cta-bg.jpg)" }}></div>
                    <div className="content-box">
                        <h3>Aventour</h3>
                        <h2>Traveler&apos;s Guide Corner.</h2>
                        <span className="text">Plan smarter. Travel better.</span>
                        <div className="btn-box">
                            <Link href="/index-2" className="theme-btn"><span>Free Download</span><i className="flaticon-arrow"></i></Link>
                            <div className="support-box">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-39.png" alt="Icon" width={24} height={24} priority /></div>
                                <div className="inner">
                                    <span>Still deciding where to travel?</span>
                                    <h4><Link href="tel:+80045678901">+800 45 6789 01</Link></h4>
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
