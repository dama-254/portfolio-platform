import React from "react";
function Hero({ projectCount }) {
  return (
    <section className="hero" id="about">
      <div className="hero-inner">
        <div className="hero-badge">Creative Agency Portfolio</div>
        <h1 className="hero-title">We craft <span className="hero-accent">digital experiences</span> that matter.</h1>
        <p className="hero-sub">A curated showcase of our best work across branding, web design, product design, and creative campaigns.</p>
        <div className="hero-stats">
          <div className="stat"><span className="stat-num">{projectCount}</span><span className="stat-label">Projects</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">5+</span><span className="stat-label">Years</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">40+</span><span className="stat-label">Clients</span></div>
        </div>
        <a href="#projects" className="hero-cta">View All Work ↓</a>
      </div>
    </section>
  );
}
export default Hero;
