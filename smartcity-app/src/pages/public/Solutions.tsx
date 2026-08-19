import { Link } from "react-router-dom";
import {
  ArrowRight,
  CloudRain,
  Droplets,
  Globe2,
  Recycle,
  Waves,
} from "lucide-react";

const solutions = [
  {
    title: "SmartDrain AI",
    description: "Intelligent drainage and flood monitoring for resilient communities and cities.",
    icon: Droplets,
    href: "/solutions/smartdrain",
  },
  {
    title: "SmartWaste",
    description: "Digital waste intelligence from collection and segregation to circular economy.",
    icon: Recycle,
    href: "/solutions/smartwaste",
  },
  {
    title: "Blue Economy",
    description: "Environmental intelligence for mangroves, coastal ecosystems and biodiversity.",
    icon: Waves,
    href: "/solutions/blue-economy",
  },
  {
    title: "Climate Intelligence",
    description: "Monitor heat waves, drought, rainfall and extreme-weather risks.",
    icon: CloudRain,
    href: "/solutions/climate-intelligence",
  },
  {
    title: "GIS Intelligence",
    description: "Turn geographic information into environmental decision intelligence.",
    icon: Globe2,
    href: "/solutions/gis",
  },
];

export default function Solutions() {
  return (
    <div className="public-page">
      <section className="page-hero">
        <div className="public-container">
          <span className="section-kicker">SMART SOLUTIONS</span>
          <h1>Environmental systems designed to work together.</h1>
          <p>
            Choose the intelligence systems your organisation needs and expand
            into a connected SmartBlue ecosystem as your programme grows.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="public-container">
          <div className="solutions-grid">
            {solutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <article className="solution-card" key={solution.title}>
                  <div className="solution-icon">
                    <Icon size={26} />
                  </div>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <Link to={solution.href} className="solution-link">
                    Learn more <ArrowRight size={17} />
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
