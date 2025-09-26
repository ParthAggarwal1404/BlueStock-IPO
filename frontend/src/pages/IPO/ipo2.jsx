import React from "react";
import "./ipo2.css";
import logo from "../../assets/logo.png"
const IPO2 = () => {
  return (
    <div className="ipo2-container">
      <div className="ipo2-card">
        <img
          src={logo}          alt="Bluestock Logo"
          className="ipo2-logo"
        />
        <h2 className="ipo2-title">BLUESTOCK</h2>
        <h3 className="ipo2-subtitle">Applying for this IPO?</h3>
        <p className="ipo2-text">
          The way you compare & invest in only the best IPO, let us help you get started by
          comparing and selecting the best Demat account. Open your Demat account now to
          apply for your favourite IPO.
        </p>
        <button className="ipo2-btn">Open a Demat Account</button>
      </div>
    </div>
  );
};

export default IPO2;
