import { Link } from "react-router-dom";
import { ArrowRight, Fish, Leaf, Map, Waves } from "lucide-react";

export default function BlueEconomy() {
  return (
    <div className="public-page">
      <section className="page-hero">
        <div className="public-container page-hero-grid">
          <div>
            <span className="section-kicker">BLUE ECONOMY INTELLIGENCE</span>
            <h1>Protect coastal ecosystems while strengthening sustainable livelihoods.</h1>
            <p>
              SmartBlue brings mangrove, biodiversity, restoration and coastal
              economic intelligence into one connected environmental system.
            </p>
            <Link to="/register" className="primary-button">
              Explore Blue Economy <ArrowRight size={18} />
            </Link>
          </div>

          <div className="page-visual-card">
            <Waves size={44} />
            <strong>Coastal Intelligence</strong>
            <span>Ecosystems • Biodiversity • Restoration • Livelihoods</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="public-container">
          <div className="feature-grid">
            <article className="feature-card"><Leaf size={28} /><h3>Mangroves</h3><p>Monitor restoration and ecosystem condition.</p></article>
            <article className="feature-card"><Fish size={28} /><h3>Biodiversity</h3><p>Support coastal biodiversity observation and conservation.</p></article>
            <article className="feature-card"><Map size={28} /><h3>Coastal mapping</h3><p>Map environmental assets and restoration areas.</p></article>
            <article className="feature-card"><Waves size={28} /><h3>Blue livelihoods</h3><p>Connect ecosystem protection with sustainable economic activity.</p></article>
          </div>
        </div>
      </section>
    </div>
  );
}
