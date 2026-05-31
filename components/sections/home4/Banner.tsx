
import Image from "next/image";
import Link from "next/link";

export default function Banner() {

  return (
    <>
        <section className="banner-style-four">
            <div className="shape-box">
                <div className="shape-1 z_2" style={{ backgroundImage: "url(/assets/images/shape/shape-46.png)" }}></div>
                <div className="shape-2" style={{ backgroundImage: "url(/assets/images/shape/shape-47.png)" }}></div>
                <div className="shape-3" style={{ backgroundImage: "url(/assets/images/shape/shape-48.png)" }}></div>
                <div className="shape-4 float-bob-y" style={{ backgroundImage: "url(/assets/images/shape/shape-49.png)" }}></div>
                <div className="shape-5 float-bob-y" style={{ backgroundImage: "url(/assets/images/shape/shape-50.png)" }}></div>
            </div>
            <div className="image-box p_absolute b_0">
                <figure className="image image-1"><Image src="/assets/images/banner/banner-1.png" alt="Image" width={612} height={850} priority /></figure>
                <figure className="image image-2"><Image src="/assets/images/banner/banner-2.png" alt="Image" width={296} height={296} priority /></figure>
                <figure className="image image-3"><Image src="/assets/images/banner/banner-3.png" alt="Image" width={296} height={296} priority /></figure>
                <figure className="image image-4"><Image src="/assets/images/banner/banner-4.png" alt="Image" width={296} height={296} priority /></figure>
            </div>
            <div className="outer-container">
                <div className="content-box">
                    <span className="special-text">Adventure Awaits</span>
                    <h2>Let&apos;s Go!</h2>
                    <div className="inner-box">
                        <div className="package-box">
                            <div className="inner">
                                <span className="special-text">80+</span>
                                <p>Handpicked Tour <br />Packages</p>
                            </div>
                        </div>
                        <div className="text-box">
                            <p>Discover unforgettable destinations, personalized
                            experiences, and seamless travel planning—all
                            in one place.</p>
                            <Link href="/index-4" className="theme-btn"><span>See Adventures</span><i className="flaticon-arrow"></i></Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
