import {
  BarChart3,
  BrainCircuit,
  Map,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const capabilities = [
  {
    title: "AI-powered insights",
    description:
      "Transform complex environmental information into patterns, predictions and practical insights.",
    icon: BrainCircuit,
  },
  {
    title: "GIS intelligence",
    description:
      "Understand where environmental challenges occur and where action should be prioritised.",
    icon: Map,
  },
  {
    title: "Advanced analytics",
    description:
      "Track environmental performance, trends, risks and programme impact with confidence.",
    icon: BarChart3,
  },
  {
    title: "Real-time systems",
    description:
      "Connect sensors, field teams and operational systems for continuous environmental visibility.",
    icon: Radio,
  },
];

export default function Intelligence() {
  return (
    <section className="section intelligence-page">
      <div className="public-container">
        <div className="section-heading centered-heading">
          <span className="section-kicker">
            ENVIRONMENTAL INTELLIGENCE
          </span>

          <h1>
            See the bigger picture.
            <br />
            Act on what matters.
          </h1>

          <p>
            SmartBlue combines AI, GIS, analytics and connected
            systems to turn environmental data into decisions.
          </p>
        </div>

        <div className="intelligence-grid">
          {capabilities.map((capability) => {
            const Icon = capability.icon;

            return (
              <article
                className="intelligence-card"
                key={capability.title}
              >
                <div className="intelligence-card-icon">
                  <Icon size={27} />
                </div>

                <h2>{capability.title}</h2>

                <p>{capability.description}</p>
              </article>
            );
          })}
        </div>

        <div className="section-heading centered-heading">
          <div className="activity-card">
            <ShieldCheck size={22} />

            <div>
              <span>SmartBlue Intelligence Layer</span>
              <strong>Connected and operational</strong>
            </div>
          </div>

          <Link to="/register" className="primary-button">
            Explore SmartBlue
          </Link>
        </div>
      </div>
    </section>
  );
}
