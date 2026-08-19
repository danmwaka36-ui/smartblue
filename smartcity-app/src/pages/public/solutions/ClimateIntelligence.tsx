import { Link } from "react-router-dom";
import { ArrowRight, CloudRain, Sun, Thermometer, Wind } from "lucide-react";

export default function ClimateIntelligence() {
  return (
    <div className="public-page">
      <section className="page-hero">
        <div className="public-container page-hero-grid">
          <div>
            <span className="section-kicker">CLIMATE INTELLIGENCE</span>
            <h1>Understand climate risks before they become bigger challenges.</h1>
            <p>
              SmartBlue brings climate signals into a unified intelligence
              layer covering heat waves, drought, rainfall, extreme weather
              and climate risk.
            </p>
            <Link to="/register" className="primary-button">
              Explore Climate Intelligence <ArrowRight size={18} />
            </Link>
          </div>

          <div className="page-visual-card">
            <Thermometer size={44} />
            <strong>Climate Risk Intelligence</strong>
            <span>Heat • Drought • Rainfall • Extreme Weather</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="public-container">
          <div className="feature-grid">
            <article className="feature-card"><Thermometer size={28} /><h3>Heat waves</h3><p>Monitor heat conditions and community exposure.</p></article>
            <article className="feature-card"><Sun size={28} /><h3>Drought</h3><p>Support awareness of prolonged dry conditions and impacts.</p></article>
            <article className="feature-card"><CloudRain size={28} /><h3>Rainfall</h3><p>Integrate rainfall intelligence into environmental risk monitoring.</p></article>
            <article className="feature-card"><Wind size={28} /><h3>Extreme weather</h3><p>Bring multiple climate signals into one decision environment.</p></article>
          </div>
        </div>
      </section>
    </div>
  );
}
