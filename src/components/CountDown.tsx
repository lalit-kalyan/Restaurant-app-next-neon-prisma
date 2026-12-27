"use client";
import React, { useEffect, useState } from "react";

const CountDown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 8,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    // Set a recurring future target (end of day / 24 hour promotion)
    const target = new Date();
    target.setHours(target.getHours() + 9);
    target.setMinutes(target.getMinutes() + 30);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = target.getTime() - now;

      if (difference <= 0) {
        clearInterval(interval);
      } else {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const m = Math.floor((difference / 1000 / 60) % 60);
        const s = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-3 md:gap-4 font-mono">
      <div className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-xl p-2.5 md:p-3 min-w-[55px] md:min-w-[65px] border border-white/10">
        <span className="text-2xl md:text-3xl font-extrabold text-yellow-400">
          {String(timeLeft.days).padStart(2, "0")}
        </span>
        <span className="text-[10px] md:text-xs text-gray-300 uppercase tracking-widest mt-0.5">
          Days
        </span>
      </div>

      <span className="text-xl font-bold text-yellow-400/80">:</span>

      <div className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-xl p-2.5 md:p-3 min-w-[55px] md:min-w-[65px] border border-white/10">
        <span className="text-2xl md:text-3xl font-extrabold text-yellow-400">
          {String(timeLeft.hours).padStart(2, "0")}
        </span>
        <span className="text-[10px] md:text-xs text-gray-300 uppercase tracking-widest mt-0.5">
          Hours
        </span>
      </div>

      <span className="text-xl font-bold text-yellow-400/80">:</span>

      <div className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-xl p-2.5 md:p-3 min-w-[55px] md:min-w-[65px] border border-white/10">
        <span className="text-2xl md:text-3xl font-extrabold text-yellow-400">
          {String(timeLeft.minutes).padStart(2, "0")}
        </span>
        <span className="text-[10px] md:text-xs text-gray-300 uppercase tracking-widest mt-0.5">
          Mins
        </span>
      </div>

      <span className="text-xl font-bold text-yellow-400/80">:</span>

      <div className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-xl p-2.5 md:p-3 min-w-[55px] md:min-w-[65px] border border-white/10">
        <span className="text-2xl md:text-3xl font-extrabold text-yellow-400 animate-pulse">
          {String(timeLeft.seconds).padStart(2, "0")}
        </span>
        <span className="text-[10px] md:text-xs text-gray-300 uppercase tracking-widest mt-0.5">
          Secs
        </span>
      </div>
    </div>
  );
};

export default CountDown;
