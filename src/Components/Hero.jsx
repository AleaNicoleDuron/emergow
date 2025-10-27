import React from "react";
import "../styles/hero.css";
import compImage from "../assets/comp.png"; // ✅ Correct image import

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-container container">
        {/* ===== Hero Content (Left) ===== */}
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-name animate-emergo">
              <span className="emer">Emer</span>
              <span className="go">Go</span>
            </span>
          </h1>

          <div className="hero-text">
            <p>
              Emergo is a smart and reliable emergency response app designed to
              keep you safe in any situation. With just one tap, you can alert
              authorities, share your real-time location, and notify your
              trusted contacts instantly. Whether it’s an accident, health
              issue, or natural disaster, Emergo helps you stay calm and respond
              fast.
            </p>
          </div>

          {/* ===== CTA Section ===== */}
          <div className="hero-cta">
            <a
              href="/EmerGo.apk"
              className="cta-button primary"
              download
            >
              Download APK
            </a>
          </div>
        </div>

        {/* ===== Hero Image (Right) ===== */}
        <div className="hero-image">
          <img src={compImage} alt="EmerGo illustration" />
        </div>

        {/* ===== Scroll Indicator ===== */}
        <div
          className="hero-scroll-indicator"
          aria-label="Scroll down indicator"
        >
          <span>Scroll Down</span>
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
