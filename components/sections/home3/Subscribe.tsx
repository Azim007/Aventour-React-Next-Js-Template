
import Link from "next/link";

export default function Subscribe_Section() {

  return (
    <>
        <section className="subscribe-section">
            <div className="bg-color-1 bg-color"></div>
            <div className="auto-container">
                <div className="inner-container">
                    <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/subscribe-bg.jpg)" }}></div>
                    <div className="row align-items-center">
                        <div className="col-lg-8 col-md-12 col-sm-12 form-column">
                            <div className="form-inner">
                                <h3>Subscribe Us</h3>
                                <form action="/index-3" method="post">
                                    <div className="form-group">
                                        <input type="email" name="email" placeholder="Email address" required />
                                        <button type="submit" className="theme-btn"><span>Subscribe Us</span><i className="flaticon-arrow"></i></button>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 social-column">
                            <div className="social-box align-3">
                                <h3>Stay Connect</h3>
                                <ul className="social-links">
                                    <li><Link href="/index-3"><i className="flaticon-youtube"></i></Link></li>
                                    <li><Link href="/index-3"><i className="flaticon-instagram-logo"></i></Link></li>
                                    <li><Link href="/index-3"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                                    <li><Link href="/index-3"><i className="flaticon-twitter"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
