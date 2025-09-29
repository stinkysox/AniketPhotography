import React, { useEffect, useState } from "react";
import { FaExclamationTriangle, FaInstagram } from "react-icons/fa";
import "./TimerComponent.css";

export default function TimerComponent() {
  const TOTAL_SECONDS = 24 * 60 * 60; // 24 hours

  const getInitialSeconds = () => {
    const stored = localStorage.getItem("timerSecondsLeft");
    return stored ? parseInt(stored, 10) : TOTAL_SECONDS;
  };

  const [secondsLeft, setSecondsLeft] = useState(getInitialSeconds);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        const newSeconds = s <= 1 ? 0 : s - 1;
        localStorage.setItem("timerSecondsLeft", newSeconds);
        return newSeconds;
      });
    }, 1000);

    return () => clearInterval(id);
  }, []);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600)
      .toString()
      .padStart(2, "0");
    const m = Math.floor((secs % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const s = Math.floor(secs % 60)
      .toString()
      .padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const isExpired = secondsLeft === 0;

  // Google Pay / UPI link for +917032066078
  const upiLink =
    "upi://pay?pa=kopelahevit5@oksbi&pn=Aniket%20Photography&cu=INR";

  return (
    <div className="timer-container">
      <h2 className="timer-heading">
        <FaExclamationTriangle className="alert-icon" /> 24 घंटे काउंटडाउन
      </h2>

      <div aria-live="polite" className="timer-display">
        {formatTime(secondsLeft)}
      </div>

      <p className="timer-warning">
        <FaExclamationTriangle className="alert-inline" /> यदि आप शेष भुगतान
        नहीं करते हैं, तो आपकी वेबसाइट और इंस्टाग्राम ब्लॉक कर दी जाएगी। कृपया
        भुगतान करें।
      </p>

      <div className="timer-buttons">
        <a
          href={upiLink}
          target="_blank"
          rel="noopener noreferrer"
          className="pay-button"
          style={{
            pointerEvents: isExpired ? "none" : "auto",
            opacity: isExpired ? 0.5 : 1,
          }}
        >
          अब भुगतान करें
        </a>
      </div>

      {isExpired && (
        <div className="expired-message">
          <FaExclamationTriangle className="alert-icon" /> समय समाप्त — कृपया
          भुगतान करें।
        </div>
      )}

      {/* Instagram profile card */}
      <div className={`ig-card ${isExpired ? "blocked" : ""}`}>
        <div className="ig-avatar-wrap">
          <img
            src="https://i.postimg.cc/zGwX6HC4/459312013-538435845305065-4769003153240851744-n.jpg"
            alt="aniket_photography2"
            className="ig-avatar"
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=aniket_photography2&size=128&background=efefef&color=555`;
            }}
          />
        </div>
        <div className="ig-info">
          <div className="ig-header">
            <h3 className="ig-username">@aniket_photography2</h3>
            <FaInstagram className="ig-icon" />
          </div>
          <p className="ig-bio">Photography Portfolio</p>
        </div>
      </div>
    </div>
  );
}
