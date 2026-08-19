import { Link } from "react-router-dom";
import { ArrowRight, Layers3, Map, MapPinned, Satellite } from "lucide-react";

export default function GIS() {
  return (
    <div className="public-page">
      <section className="page-hero">
        <div className="public-container page-hero-grid">
          <div>
            <span className="section-kicker">GIS & MAPPING</span>
            <h1>See environmental intelligence where it matters.</h1>
            <p>
              SmartBlue's GIS layer connects environmental systems to location,
              enabling users to understand patterns, hotspots, assets and risks.
            </p>
            <Link to="/register" className="primary-button">
              Explore GIS Intelligence <ArrowRight size={18} />
            </Link>
          </div>

          <div className="page-visual-card">
            <Map size={44} />
            <strong>Spatial Intelligence</strong>
            <span>Maps • Layers • Assets • Risk Areas</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="public-container">
          <div className="feature-grid">
            <article className="feature-card"><MapPinned size={28} /><h3>Risk mapping</h3><p>Visualise environmental risks and priority areas.</p></article>
            <article className="feature-card"><Layers3 size={28} /><h3>Data layers</h3><p>Combine environmental datasets into a common operating picture.</p></article>
            <article className="feature-card"><Satellite size={28} /><h3>Environmental observation</h3><p>Support field and remote environmental monitoring.</p></article>
            <article className="feature-card"><Map size={28} /><h3>Decision mapping</h3><p>Help institutions understand where resources and interventions are needed.</p></article>
          </div>
        </div>
      </section>
    </div>
  );
}
