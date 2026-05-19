import React from "react"; 
import "../styles/global.css";

const Navbar = () => { 
  return (
     <nav className="navbar">
       <div className="logo">WalletWise🦉</div>

<ul className="nav-links">
    <li><a href="#features" className="nav-btn">Features</a></li>
    <li><a href="#how" className="nav-btn">How It Works</a></li>
    <li><a href="#security "className="nav-btn">Security</a></li>
    <li><a href="#contact"className="nav-btn">Contact</a></li>
  </ul>

  <div className="nav-buttons">
    <button className="btn-outline"
    onClick={()=>{
        window.location.href="/signup.html";
    }}
    >Get Started</button>
    <button className="btn-primary">Try Demo</button>
  </div>
</nav>


); };

export default Navbar;
