import React from "react";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Stay Updated with Opportunities & Announcements</h1>
        <p>
          Get the latest updates on jobs, training, and worker events delivered
          straight to you.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Latest Newssss</button>
          <button className="secondary-btn">View Events</button>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="announcement"
        />
      </div>
    </section>
  );
};

export default HeroSection;
