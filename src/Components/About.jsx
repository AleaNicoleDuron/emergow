import React from "react";
import "../styles/about.css";

const About = () => {
  return (
    <section id="about">
      {/* ===============================
          ABOUT HEADER
      =============================== */}
      <div className="about-header">
        <h2>
          About <span className="emer">Emer</span>
          <span className="go">Go</span>
        </h2>
        <p> 
<b>
          <span className="emer">Emer</span>
          <span className="go">Go</span> is a mobile and web application
          designed to help users connect faster, stay informed, and take action
          in emergency situations. Our mission is to make emergency response
          and assistance more accessible, efficient, and reliable for everyone.
          </b>
        </p> 
        
        <p>
            <b>
          With <span className="emer">Emer</span>
          <span className="go">Go</span>, users can report incidents, locate
          nearby emergency services, and receive real-time safety alerts — all
          through one simple and responsive platform.
          </b>
        </p>
      </div>

      {/* ===============================
          ABOUT CARDS
      =============================== */}
      <div className="about-cards">
        <div className="about-card">
          <h3>Real-Time Alerts</h3>
          <p>
            Stay updated with instant notifications during emergencies, ensuring you’re 
            always aware of important events as they happen. Our real-time alerts help users
            act quickly, make informed decisions, and stay safe in any situation.
          </p>
        </div>

        <div className="about-card">
          <h3>Emergency Locator</h3>
          <p>
            Find the nearest hospitals, police stations, and fire departments
            directly from the app with just a tap. Connect with local responders and citizens to share information,
            report incidents, and assist others in real time.
          </p>
        </div>

        <div className="about-card">
          <h3>Community Support</h3>
          <p>
            Provides quick and reliable first aid information to help users respond 
            effectively during emergencies. It offers step-by-step guides for common 
            injuries and medical situations, ensuring that anyone can deliver basic care 
            while waiting for professional help.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
