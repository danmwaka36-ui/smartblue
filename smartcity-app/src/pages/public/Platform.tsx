import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  Droplets,
  Globe2,
  Recycle,
  ShieldCheck,
  Waves,
} from "lucide-react";

const modules = [
  {
    title: "Community Resilience",
    description: "Understand vulnerability, preparedness and local environmental risks.",
    icon: ShieldCheck,
    href: "/resilience",
  },
  {
    title: "Environmental Intelligence",
    description: "Combine data, AI, GIS and field observations into actionable intelligence.",
    icon: BrainCircuit,
    href: "/intelligence",
  },
  {
    title: "SmartDrain AI",
    description: "Monitor drainage systems, flood conditions and emerging flood risks.",
    icon: Droplets,
    href: "/solutions/smartdrain",
  },
  {
    title: "SmartWaste",
    description: "Connect waste mapping, collection, segregation and circular economy systems.",
    icon: Recycle,
    href: "/solutions/smartwaste",
  },
  {
    title: "Blue Economy",
    description: "Monitor coastal ecosystems, biodiversity and restoration activities.",
    icon: Waves,
    href: "/solutions/blue-economy",
  },
  {
    title: "GIS & Mapping",
    description: "Visualize environmental conditions and risks geographically.",
    icon: Globe2,
    href: "/solutions/gis",
  },
];

export default function Platform() {
  return (
    <div className="public-page">
      <section className="page-hero">
        <div className="public-container">
          <span className="section-kicker">THE SMARTBLUE PLATFORM</span>
          <h1>One platform. Multiple intelligence systems.</h1>
          <p>
            SmartBlue brings environmental intelligence, climate intelligence,
            community resilience and operational systems together in one
            scalable SaaS platform.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="public-container">
          <div className="solutions-grid">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <article className="solution-card" key={module.title}>
                  <div className="solution-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{module.title}</h3>
                  <p>{module.description}</p>

                  <Link to={module.href} className="solution-link">
                    Explore module <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
