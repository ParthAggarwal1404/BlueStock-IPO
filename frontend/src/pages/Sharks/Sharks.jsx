import React from "react";
import RakeshJhunjhunwala from '../../assets/Rakesh_Jhunjhunwala.png'
import AnilGoel from '../../assets/AnilGoel.png'
import Ashish from '../../assets/Ashish.png'
import Ashish_Kacholia from '../../assets/Ashish_Kacholia.png'
import Dolly from '../../assets/Dolly.png'
import Hemendra from '../../assets/Hemendra.png'
import Nemish from '../../assets/Nemish.png'
const investors = [
  {
    name: "Rakesh Jhunjhunwala",
    image: RakeshJhunjhunwala,
    description: "He started investing in the 90s",
  },
  {
    name: "Anil Goel",
    image: AnilGoel ,
    description: "He started investing in the 80s",
  },
  {
    name: "Ashish Dhawan",
    image: Ashish,
    description: "He started investing in the 90s",
  },
  {
    name: "Ashish Kacholia",
    image: Ashish_Kacholia,
    description: "He started investing in the 90s",
  },
  {
    name: "Dolly Rajeev Khanna",
    image: Dolly,
    description: "He started investing in the 90s",
  },
  {
    name: "Hemendra Kothari",
    image:Hemendra ,
    description: "He started investing in the 80s",
  },
  {
    name: "Nemish Shah",
    image: Nemish,
    description: "He started investing in the 90s",
  },
  
];

const Shark = () => {
  return (
    <div style={styles.container}>
      <h1 className="heading1" style={styles.heading} >Shark Investors</h1>
      <p style={styles.subheading}>
        Look into the portfolio of these Super Investors to find out their favourite stocks.
      </p>
      <input type="text" placeholder="eg: Damani" style={styles.searchBox} />
      <div style={styles.grid}>
        {investors.map((investor, index) => (
          <div key={index} style={styles.card}>
            <img src={investor.image} alt={investor.name} style={styles.image} />
            <h3 style={styles.name}>{investor.name}</h3>
            <p style={styles.description}>{investor.description}</p>
            <button style={styles.button}>View Holdings</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {

   
  container: {
   
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "white",
    width:"95%",
    marginTop:"8%",
    marginLeft:"2.5%",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "bold",
 

  },
  subheading: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "20px",
  },
  searchBox: {
    padding: "10px",
    width: "250px",
    marginBottom: "20px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "10px",
    padding: "20px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  },
  image: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
  },
  name: {
    fontSize: "18px",
    fontWeight: "bold",
  },
  description: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "10px",
  },
  button: {
    backgroundColor: "#4f46e5",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
  },

  


};

styles["@media (max-width: 600px)"] = {
    container: {
      width: "100%",
      margin: "0 auto",
      padding: "0 10px",
    },
    grid: {
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    },
    card: {
      padding: "10px",
    },
    image: {
      width: "70px",
      height: "70px",
    },
    name: {
      fontSize: "14px",
    },
    description: {
      fontSize: "10px",
    },
    button: {
      fontSize: "10px",
      padding: "6px 10px",
    },
  };

export default Shark;
