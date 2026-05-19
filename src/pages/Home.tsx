import React from "react"; 
import Navbar from "../components/Navbar"
import Hero from "../components/Hero";

const Home = () => {
     return ( 
     <>
      <Navbar />
       <Hero />

       {/* Features Section */}
      <section id="features" className="section">
        <h2>Features</h2>
        <ul>
          <li>📸 AI-powered receipt scanning</li>
          <li>📊 Smart budgeting dashboards</li>
          <li>💡 Personalized savings insights</li>
          <li>🔍 Full searchable expense history</li>
          <li>📤 CSV export for reports</li>
        </ul>
      </section>

      {/* How It Works Section */}
      <section id="how" className="section">
        <h2>How It Works</h2>
        <ol>
          <li>Snap or upload a receipt</li>
          <li>AI extracts merchant, date, category, and amount</li>
          <li>Track spending against budgets</li>
          <li>Get AI-driven tips to save more</li>
        </ol>
      </section>

      {/* Security Section */}
      <section id="security" className="section">
        <h2>Security</h2>
        <p>
        🔐 Bank-level encryption keeps your data safe.</p>
        <p>🛡️ Row-level security ensures only you can access your expenses. </p>
       <p> 🚫 No third-party sharing of your financial information.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email us at support@walletwise.com</p>
      </section>
        </>
         );
         };

export default Home;