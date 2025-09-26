import React from "react";
import Nova from "../../assets/Nova.png";
import EPack from "../../assets/EPack.png";
import RKSwamy from "../../assets/RKSwamy.png";
import "./ipo1.css";

const IPO1 = () => {
  const ipoData = [
    {
      img: Nova,
      name: "Nova Agritech Ltd.",
      priceBand: "Rs 39 - 41",
      open: "2024-01-22",
      close: "2024-01-24",
      issueSize: "143.81 Cr.",
      issueType: "Book Built",
      listingDate: "2024-01-30",
    },
    {
      img: EPack,
      name: "EPACK Durable Ltd.",
      priceBand: "Rs 218 - 230",
      open: "2024-01-19",
      close: "2024-01-23",
      issueSize: "640.05 Cr.",
      issueType: "Book Built",
      listingDate: "2024-01-29",
    },
    {
      img: RKSwamy,
      name: "RK Swamy Ltd.",
      priceBand: "Not Issued",
      open: "Not Issued",
      close: "Not Issued",
      issueSize: "Not Issued",
      issueType: "Book Built",
      listingDate: "Not Issued",
    },
  ];

  return (
    <div className="ipo-container">
      <h2 className="ipo-title">IPO</h2>
      <p className="ipo-subtitle">
        Following is the list of companies for IPO as of today.
      </p>

      <div className="ipo-header">
        <h3>Upcoming</h3>
      </div>

      <p className="ipo-info">
        Companies that have filed for an IPO with SEBI. Few details might be
        disclosed by the companies later on.
      </p>

      <div className="ipo-list">
        {ipoData.map((ipo, index) => (
          <div className="ipo-card" key={index}>
            {/* Header row */}
            <div className="ipo-header-row">
              <img src={ipo.img} alt={ipo.name} className="ipo-img" />
              <h3 className="ipo-name">{ipo.name}</h3>
            </div>

            {/* Info grid */}
            <div className="ipo-info-grid">
              <div>
                <p className="label">PRICE BAND</p>
                <p className="value">{ipo.priceBand}</p>
              </div>
              <div>
                <p className="label">OPEN</p>
                <p className="value">{ipo.open}</p>
              </div>
              <div>
                <p className="label">CLOSE</p>
                <p className="value">{ipo.close}</p>
              </div>
              <div>
                <p className="label">ISSUE SIZE</p>
                <p className="value">{ipo.issueSize}</p>
              </div>
              <div>
                <p className="label">ISSUE TYPE</p>
                <p className="value">{ipo.issueType}</p>
              </div>
              <div>
                <p className="label">LISTING DATE</p>
                <p className="value">{ipo.listingDate}</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="ipo-buttons">
              <button className="rhp-btn">RHP</button>
              <button className="drhp-btn">DRHP</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IPO1;
