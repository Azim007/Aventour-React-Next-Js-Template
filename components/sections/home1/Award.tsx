import Image from "next/image";

export default function Award_Section() {

  return (
    <>
        <section className="award-section">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/award-bg.jpg)" }}></div>
            <div className="auto-container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-12 text-column">
                        <div className="text-box">
                            <h2>Recognized for Excellence in Travel</h2>
                            <p>Celebrated by travelers and trusted worldwide.</p>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 award-column">
                        <div className="award-content">
                            <ul className="award-list">
                                <li><Image src="/assets/images/icons/award-1.png" alt="Image" width={219} height={80} priority /></li>
                                <li><Image src="/assets/images/icons/award-2.png" alt="Image" width={220} height={80} priority /></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
