import React from "react";
import { Link } from "react-router-dom";

function Navigation() {
  return (
    <nav style={navStyle}>
      <div style={logoStyle}>Heritage sites in India and world places and their scientific importance</div>
      <div style={linkContainerStyle}>
        <Link to="/" style={{lfontFamily: "Trebuchet MS",fontWeight: "bold",color: "white", textDecoration: "none"}}>
          Home
        </Link>
      
      </div>
    </nav>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  backgroundColor: "navy",
  padding: "15px 20px",
  color: "white",
  fontSize: "18px",
};

const logoStyle = {
  fontWeight: "bold",
  fontSize: "22px",
  justifyContent:"center",
  fontFamily: "Serif",
  
};


const linkContainerStyle = {
  display: "flex",
  gap: "20px",
};



export default Navigation;
