import React from "react"; 
import "../styles/global.css";

const Hero = () => { return ( <section className="hero"> <p className="hero-tag">AI-Powered Finance • Try it free</p>

<h1>
    Track Your Spending.
    <br />
    <span>Grow your Wealth.</span>
  </h1>

  <p className="hero-text">
    Snap a receipt, track expenses, manage budgets,
    and get AI-powered insights — all in one beautiful app.
  </p>

  <div className="hero-buttons">
    <button className="btn-primary"
     onClick={()=>{
        window.location.href="/signup.html";
    }}
    >Get Started Free➡️</button>
    <button className="btn-outline"
    onClick={()=>{
        window.location.href="/demo.html";
    }}
    
    >
        ▶️Try Live Demo
        </button>


  </div>
</section>

); };

export default Hero;