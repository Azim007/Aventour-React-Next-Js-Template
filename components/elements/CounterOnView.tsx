"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

export default function CounterOnView({
  end,
  duration = 2,
}: {
  end: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref}>
      {inView ? <CountUp end={end} duration={duration} /> : 0}
    </span>
  );
}