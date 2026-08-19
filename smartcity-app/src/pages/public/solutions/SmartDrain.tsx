import { Link } from "react-router-dom";
import { ArrowRight, CloudRain, Droplets, Gauge, Map } from "lucide-react";

export default function SmartDrain() {
  return (
    <div className="public-page">
      <section className="page-hero">
        <div className="public-container page-hero-grid">
          <div>
            <span className="section-kicker">SMARTDRAIN AI</span>
            <h1>Intelligent flood and drainage monitoring.</h1>
            <p>
              SmartDrain AI connects drainage information, sensors, GIS and
              environmental observations to support earlier flood awareness
              and better infrastructure decisions.
            </p>
            <Link to="/register" className="primary-button">
              Explore SmartDrain AI <ArrowRight size={18} />
            </Link>
          </div>

          <div className="page-visual-card">
            <Droplets size={44} />
            <strong>Flood Intelligence</strong>
            <span>Monitoring • Mapping • Risk • Response</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="public-container">
          <div className="feature-grid">
            <article className="feature-card"><Droplets size={28} /><h3>Flood monitoring</h3><p>Track environmental conditions affecting flood risk.</p></article>
            <article className="feature-card"><Map size={28} /><h3>Drainage mapping</h3><p>Visualise drainage networks and priority areas geographically.</p></article>
            <article className="feature-card"><CloudRain size={28} /><h3>Weather intelligence</h3><p>Combine rainfall and environmental information for better awareness.</p></article>
            <article className="feature-card"><Gauge size={28} /><h3>Risk intelligence</h3><p>Support prioritisation of intervention and preparedness.</p></article>
          </div>
        </div>
      </section>
    </div>
  );
}
