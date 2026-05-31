'use client';
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from 'react';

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

export default function ComingSoon() {
  const countdown = useCountdown(new Date('2027-03-18T00:00:00'));

  return (
        <section className="comingsoon-section">
            <div className="outer-container">
                <div className="left-content centred">
                    <figure className="logo-box"><a href="index.html"><Image src="/assets/images/logo.png" alt="Logo" width={249} height={48} priority /></a></figure>
                    <h2>Coming Soon</h2>
                    <h3>Maldives Magic</h3>
                    <p>A dreamy island getaway with turquoise lagoons and luxury stays.</p>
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
                    <div className="btn-box"><Link href="/" className="theme-btn"><span>See Adventures</span><i className="flaticon-arrow"></i></Link></div>
                </div>
                <div className="right-content">
                    <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/comingsoon-bg.jpg)" }}></div>
                    <div className="form-box">
                        <form action="/contact" method="post">
                            <div className="form-group">
                                <input type="email" name="email" placeholder="Enter your email email..." required />
                                <button type="submit"><span>Notify Me</span><i className="flaticon-arrow"></i></button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>  
  );
}
