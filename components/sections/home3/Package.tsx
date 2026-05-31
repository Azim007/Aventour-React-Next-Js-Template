'use client'
import { useEffect, useState } from 'react';
import Link from "next/link";

// Countdown hook
const useCountdown = (targetDate: Date) => {
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({
          days: '00',
          hours: '00',
          minutes: '00',
          seconds: '00',
        });
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (distance % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({
          days: String(days).padStart(2, '0'),
          hours: String(hours).padStart(2, '0'),
          minutes: String(minutes).padStart(2, '0'),
          seconds: String(seconds).padStart(2, '0'),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
};

export default function Package_Section() {

    // tab
    const [activeTab, setActiveTab] = useState("tab-1");

    // countdown
    const countdown = useCountdown(new Date('2027-03-18T00:00:00'));
    const countdown2 = useCountdown(new Date('2027-02-18T00:00:00'));
    const countdown3 = useCountdown(new Date('2027-01-18T00:00:00'));
    const countdown4 = useCountdown(new Date('2026-12-18T00:00:00'));

  return (
    <>
        <section className="package-style-two sec-pad">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-34.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <div className="sub-title"><i className="flaticon-parachuting"></i><span>Special Packages</span></div>
                    <h2>Exclusive Travel Deals</h2>
                    <p className="mt_12">Plan your journey to our most sought-after spots.</p>
                </div>
                <div className="tabs-box">
                    <div className="inner-box">
                        <ul className="tab-btns tab-buttons clearfix">
                            <li className={`tab-btn ${activeTab === "tab-1" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-1")}>
                                <h3>Thailand</h3>
                                <div className="location"><i className="flaticon-location"></i><span>Bangkok, Chiang Mai, Krabi</span></div>
                            </li>
                            <li className={`tab-btn ${activeTab === "tab-2" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-2")}>
                                <h3>Egypt</h3>
                                <div className="location"><i className="flaticon-location"></i><span>Giza, Alexandria</span></div>
                            </li>
                            <li className={`tab-btn ${activeTab === "tab-3" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-3")}>
                                <h3>Indonesia</h3>
                                <div className="location"><i className="flaticon-location"></i><span>Lombok, Komodo Island, Sumatra</span></div>
                            </li>
                            <li className={`tab-btn ${activeTab === "4" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-4")}>
                                <h3>France</h3>
                                <div className="location"><i className="flaticon-location"></i><span>Paris, Toulouse, Bordeaux</span></div>
                            </li>
                        </ul>
                        <div className="tabs-content">
                            {activeTab === "tab-1" && (
                            <div className="tab active-tab" id="tab-1">
                                <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/package-bg.jpg)" }}></div>
                                <div className="content-box clearfix">
                                    <div className="upper-box">
                                        <div className="text">$249.00 / Traveler</div><br />
                                        <div className="text"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="timer">
                                            <div className="cs-countdown">
                                                <ul className="countdown time-countdown-two">
                                                    <li>
                                                        <div className="box">
                                                            <span className="days">{countdown.days}</span>
                                                            <span className="timeRef">Days</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="hours">{countdown.hours}</span>
                                                            <span className="timeRef clr-1">Hours</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="minutes">{countdown.minutes}</span>
                                                            <span className="timeRef clr-2">Minutes</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="seconds">{countdown.seconds}</span>
                                                            <span className="timeRef clr-3">Seconds</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="link-box light"><Link href="/index-3"><span>Book Your Tour</span><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeTab === "tab-2" && (
                            <div className="tab active-tab" id="tab-2">
                                <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/package-bg-2.jpg)" }}></div>
                                <div className="content-box clearfix">
                                    <div className="upper-box">
                                        <div className="text">$499.00 / Traveler</div><br />
                                        <div className="text"><i className="flaticon-calendar-1"></i><span>6 D - 5 N</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="timer">
                                            <div className="cs-countdown">
                                                <ul className="countdown time-countdown-two">
                                                    <li>
                                                        <div className="box">
                                                            <span className="days">{countdown2.days}</span>
                                                            <span className="timeRef">Days</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="hours">{countdown2.hours}</span>
                                                            <span className="timeRef clr-1">Hours</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="minutes">{countdown2.minutes}</span>
                                                            <span className="timeRef clr-2">Minutes</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="seconds">{countdown2.seconds}</span>
                                                            <span className="timeRef clr-3">Seconds</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="link-box light"><Link href="/index-3"><span>Book Your Tour</span><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeTab === "tab-3" && (
                            <div className="tab active-tab" id="tab-3">
                                <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/package-bg-3.jpg)" }}></div>
                                <div className="content-box clearfix">
                                    <div className="upper-box">
                                        <div className="text">$349.00 / Traveler</div><br />
                                        <div className="text"><i className="flaticon-calendar-1"></i><span>7 D - 6 N</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="timer">
                                            <div className="cs-countdown">
                                                <ul className="countdown time-countdown-two">
                                                    <li>
                                                        <div className="box">
                                                            <span className="days">{countdown3.days}</span>
                                                            <span className="timeRef">Days</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="hours">{countdown3.hours}</span>
                                                            <span className="timeRef clr-1">Hours</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="minutes">{countdown3.minutes}</span>
                                                            <span className="timeRef clr-2">Minutes</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="seconds">{countdown3.seconds}</span>
                                                            <span className="timeRef clr-3">Seconds</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="link-box light"><Link href="/index-3"><span>Book Your Tour</span><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeTab === "tab-4" && (
                            <div className="tab active-tab" id="tab-4">
                                <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/package-bg-4.jpg)" }}></div>
                                <div className="content-box clearfix">
                                    <div className="upper-box">
                                        <div className="text">$699.00 / Traveler</div><br />
                                        <div className="text"><i className="flaticon-calendar-1"></i><span>5 D - 4 N</span></div>
                                    </div>
                                    <div className="lower-box">
                                        <div className="timer">
                                            <div className="cs-countdown">
                                                <ul className="countdown time-countdown-two">
                                                    <li>
                                                        <div className="box">
                                                            <span className="days">{countdown4.days}</span>
                                                            <span className="timeRef">Days</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="hours">{countdown4.hours}</span>
                                                            <span className="timeRef clr-1">Hours</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="minutes">{countdown4.minutes}</span>
                                                            <span className="timeRef clr-2">Minutes</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="box">
                                                            <span className="seconds">{countdown4.seconds}</span>
                                                            <span className="timeRef clr-3">Seconds</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="link-box light"><Link href="/index-3"><span>Book Your Tour</span><i className="flaticon-arrow"></i></Link></div>
                                    </div>
                                </div>
                            </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
