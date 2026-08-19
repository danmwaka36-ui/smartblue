import {
  Activity,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  CloudRain,
  Database,
  Globe2,
  Gauge,
  Map,
  MapPin,
  Radar,
  Recycle,
  Satellite,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Waves,
  Wifi,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./home.css";

const solutions = [
  {
    icon: CloudRain,
    title: "SmartDrain AI",
    label: "Climate Risk",
    description:
      "Detect drainage conditions, identify flood risks and support earlier intervention using sensors, AI and spatial intelligence.",
    href: "/solutions/smartdrain",
  },
  {
    icon: Recycle,
    title: "SmartWaste",
    label: "Circular Economy",
    description:
      "Turn waste collection, segregation and environmental data into actionable intelligence for cleaner communities.",
    href: "/solutions/smartwaste",
  },
  {
    icon: Waves,
    title: "Blue Economy",
    label: "Coastal Intelligence",
    description:
      "Monitor coastal ecosystems, marine environments and blue economy opportunities through connected intelligence.",
    href: "/solutions/blue-economy",
  },
  {
    icon: Map,
    title: "GIS & Mapping",
    label: "Spatial Intelligence",
    description:
      "Visualise environmental assets, risks, infrastructure and community information on intelligent geographic maps.",
    href: "/solutions/gis",
  },
  {
    icon: BrainCircuit,
    title: "Climate Intelligence",
    label: "AI & Analytics",
    description:
      "Transform environmental datasets into forecasts, risk indicators, patterns and decision-support insights.",
    href: "/intelligence",
  },
];

const intelligenceSteps = [
  {
    icon: Radar,
    number: "01",
    title: "Detect",
    description:
      "Sensors, satellites, GIS, field teams and communities continuously generate environmental signals.",
  },
  {
    icon: Database,
    number: "02",
    title: "Connect",
    description:
      "SmartBlue brings fragmented environmental information into one connected intelligence layer.",
  },
  {
    icon: BrainCircuit,
    number: "03",
    title: "Understand",
    description:
      "AI and analytics identify patterns, anomalies, risks and emerging environmental conditions.",
  },
  {
    icon: Gauge,
    number: "04",
    title: "Prioritise",
    description:
      "Decision-makers see what requires attention, where it is happening and why it matters.",
  },
  {
    icon: Zap,
    number: "05",
    title: "Act",
    description:
      "Institutions and communities turn intelligence into coordinated interventions and measurable impact.",
  },
];

const audiences = [
  "County governments",
  "Environmental organisations",
  "NGOs & development partners",
  "Research institutions",
  "Coastal communities",
  "Climate & sustainability teams",
];

const impactAreas = [
  {
    title: "Climate resilience",
    description:
      "Identify vulnerabilities earlier and strengthen preparedness for climate-related risks.",
  },
  {
    title: "Cleaner communities",
    description:
      "Improve environmental monitoring, waste intelligence and local action.",
  },
  {
    title: "Healthy ecosystems",
    description:
      "Generate better intelligence for coastal, marine and terrestrial ecosystems.",
  },
  {
    title: "Better decisions",
    description:
      "Replace fragmented information with evidence-based environmental intelligence.",
  },
];

export default function Home() {
  return (
    <main className="smartblue-home">
      {/* HERO */}
      <section className="sb-hero">
        <div className="sb-hero-glow sb-glow-one" />
        <div className="sb-hero-glow sb-glow-two" />
        <div className="sb-hero-grid" />

        <div className="sb-container sb-hero-grid-layout">
          <div className="sb-hero-copy">
            <div className="sb-eyebrow">
              <Sparkles size={15} />
              ENVIRONMENTAL INTELLIGENCE PLATFORM
            </div>

            <h1>
              See environmental risk
              <span> before it becomes a crisis.</span>
            </h1>

            <p className="sb-hero-description">
              SmartBlue connects AI, GIS, sensors, satellite intelligence,
              environmental data and communities to help organisations
              understand risk, make faster decisions and build a more
              resilient planet.
            </p>

            <div className="sb-hero-actions">
              <Link to="/register" className="sb-button sb-button-primary">
                Explore SmartBlue
                <ArrowRight size={18} />
              </Link>

              <Link to="/platform" className="sb-button sb-button-secondary">
                Discover the platform
                <ChevronRight size={17} />
              </Link>
            </div>

            <div className="sb-trust-row">
              <div className="sb-trust-item">
                <CheckCircle2 size={17} />
                AI-powered
              </div>

              <div className="sb-trust-item">
                <CheckCircle2 size={17} />
                GIS-enabled
              </div>

              <div className="sb-trust-item">
                <CheckCircle2 size={17} />
                Community-connected
              </div>
            </div>
          </div>

          {/* COMMAND CENTER */}
          <div className="sb-command-wrap">
            <div className="sb-command-card">
              <div className="sb-command-top">
                <div>
                  <span>SMARTBLUE COMMAND CENTER</span>
                  <h3>Environmental Intelligence</h3>
                </div>

                <div className="sb-live">
                  <i />
                  LIVE
                </div>
              </div>

              <div className="sb-command-metrics">
                <div>
                  <span>Risk Index</span>
                  <strong>72</strong>
                  <small>Moderate</small>
                </div>

                <div>
                  <span>Systems</span>
                  <strong>24</strong>
                  <small>Online</small>
                </div>

                <div>
                  <span>Alerts</span>
                  <strong>08</strong>
                  <small>Monitoring</small>
                </div>
              </div>

              <div className="sb-map">
                <div className="sb-map-header">
                  <div>
                    <span>LIVE ENVIRONMENTAL MAP</span>
                    <strong>Coastal Intelligence Network</strong>
                  </div>
                  <Map size={18} />
                </div>

                <div className="sb-map-surface">
                  <div className="sb-map-contour contour-one" />
                  <div className="sb-map-contour contour-two" />
                  <div className="sb-map-contour contour-three" />

                  <span className="sb-map-marker marker-one">
                    <DropletIcon />
                  </span>

                  <span className="sb-map-marker marker-two">
                    <Waves size={13} />
                  </span>

                  <span className="sb-map-marker marker-three">
                    <Recycle size={13} />
                  </span>

                  <span className="sb-map-marker marker-four">
                    <ShieldCheck size={13} />
                  </span>

                  <span className="sb-map-pulse" />
                </div>
              </div>

              <div className="sb-command-footer">
                <div>
                  <span>AI RISK ANALYSIS</span>
                  <strong>Flood exposure increasing</strong>
                </div>

                <TrendingUp size={20} />
              </div>
            </div>

            <div className="sb-floating-card sb-floating-top">
              <Satellite size={19} />
              <div>
                <span>Data sources</span>
                <strong>GIS · IoT · Satellite</strong>
              </div>
            </div>

            <div className="sb-floating-card sb-floating-bottom">
              <Users size={19} />
              <div>
                <span>Connected network</span>
                <strong>Communities + institutions</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="sb-container sb-hero-bottom">
          <div>ONE PLATFORM</div>
          <span />
          <div>ONE INTELLIGENCE LAYER</div>
          <span />
          <div>ONE SHARED VIEW OF ENVIRONMENTAL RISK</div>
        </div>
      </section>

      {/* PROOF / VALUE */}
      <section className="sb-proof-section">
        <div className="sb-container">
          <div className="sb-proof-grid">
            <div>
              <span>01</span>
              <strong>Observe</strong>
              <p>Capture environmental signals.</p>
            </div>

            <div>
              <span>02</span>
              <strong>Analyse</strong>
              <p>Convert data into intelligence.</p>
            </div>

            <div>
              <span>03</span>
              <strong>Predict</strong>
              <p>Identify emerging risks.</p>
            </div>

            <div>
              <span>04</span>
              <strong>Respond</strong>
              <p>Turn intelligence into action.</p>
            </div>
          </div>
        </div>
      </section>

      {/* INNOVATION / PROBLEM */}
      <section className="sb-section sb-innovation">
        <div className="sb-container">
          <div className="sb-innovation-header">
            <div>
              <span className="sb-kicker">
                THE ENVIRONMENTAL INTELLIGENCE GAP
              </span>

              <h2>
                Environmental challenges are connected.
                <span> Our intelligence should be too.</span>
              </h2>
            </div>

            <p>
              Environmental information is often scattered across sensors,
              spreadsheets, reports, maps, departments and communities.
              SmartBlue brings those signals together so organisations can
              move from fragmented information to coordinated intelligence.
            </p>
          </div>

          <div className="sb-innovation-comparison">
            <div className="sb-fragmented-panel">
              <div className="sb-comparison-label">
                <span>01</span>
                BEFORE SMARTBLUE
              </div>

              <h3>
                Fragmented environmental information
              </h3>

              <div className="sb-fragmented-items">
                <div>
                  <Database size={18} />
                  <span>Disconnected datasets</span>
                </div>

                <div>
                  <Map size={18} />
                  <span>Separate maps and reports</span>
                </div>

                <div>
                  <Wifi size={18} />
                  <span>Isolated sensor systems</span>
                </div>

                <div>
                  <Users size={18} />
                  <span>Limited community intelligence</span>
                </div>

                <div>
                  <TrendingUp size={18} />
                  <span>Reactive decision-making</span>
                </div>
              </div>

              <div className="sb-fragmented-footer">
                <span>Challenge</span>
                <strong>Information exists, but intelligence is disconnected.</strong>
              </div>
            </div>

            <div className="sb-innovation-core">
              <div className="sb-core-ring sb-core-ring-one" />
              <div className="sb-core-ring sb-core-ring-two" />

              <div className="sb-core-node">
                <BrainCircuit size={30} />
                <strong>SMARTBLUE</strong>
                <span>INTELLIGENCE LAYER</span>
              </div>

              <div className="sb-core-signal signal-top">
                AI
              </div>

              <div className="sb-core-signal signal-right">
                GIS
              </div>

              <div className="sb-core-signal signal-bottom">
                IoT
              </div>

              <div className="sb-core-signal signal-left">
                DATA
              </div>
            </div>

            <div className="sb-action-panel">
              <div className="sb-comparison-label">
                <span>02</span>
                WITH SMARTBLUE
              </div>

              <h3>
                Intelligence that supports action
              </h3>

              <div className="sb-action-items">
                <div>
                  <Radar size={18} />
                  <span>Earlier risk detection</span>
                </div>

                <div>
                  <BrainCircuit size={18} />
                  <span>AI-powered analysis</span>
                </div>

                <div>
                  <MapPin size={18} />
                  <span>Location-based intelligence</span>
                </div>

                <div>
                  <ShieldCheck size={18} />
                  <span>Prioritised interventions</span>
                </div>

                <div>
                  <Zap size={18} />
                  <span>Coordinated action</span>
                </div>
              </div>

              <div className="sb-action-footer">
                <span>Outcome</span>
                <strong>Data becomes intelligence. Intelligence becomes action.</strong>
              </div>
            </div>
          </div>

          <div className="sb-innovation-statement">
            <div className="sb-statement-icon">
              <Sparkles size={20} />
            </div>

            <div>
              <strong>
                SmartBlue is not another environmental dashboard.
              </strong>

              <span>
                It is an intelligence layer designed to connect environmental
                data, technology, institutions and communities around the
                decisions that matter.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SMARTBLUE INTELLIGENCE ECOSYSTEM */}
      <section className="sb-section sb-ecosystem">
        <div className="sb-container">

          <div className="sb-section-heading centered">
            <span className="sb-kicker">
              THE SMARTBLUE ECOSYSTEM
            </span>

            <h2>
              One connected ecosystem.
              <span> One intelligence layer.</span>
            </h2>

            <p>
              SmartBlue connects environmental data, intelligent technologies,
              specialised solutions and communities into one coordinated
              environmental intelligence ecosystem.
            </p>
          </div>

          <div className="sb-ecosystem-architecture">

            {/* DATA SOURCES */}
            <div className="sb-ecosystem-layer">
              <div className="sb-ecosystem-layer-label">
                <span>01</span>
                <strong>ENVIRONMENTAL SIGNALS</strong>
                <small>
                  Where environmental intelligence begins
                </small>
              </div>

              <div className="sb-ecosystem-nodes">
                <div className="sb-ecosystem-node">
                  <Satellite size={20} />
                  <strong>Satellite</strong>
                  <span>Earth observation</span>
                </div>

                <div className="sb-ecosystem-node">
                  <Wifi size={20} />
                  <strong>IoT Sensors</strong>
                  <span>Real-time signals</span>
                </div>

                <div className="sb-ecosystem-node">
                  <Map size={20} />
                  <strong>GIS</strong>
                  <span>Spatial intelligence</span>
                </div>

                <div className="sb-ecosystem-node">
                  <Users size={20} />
                  <strong>Communities</strong>
                  <span>Local knowledge</span>
                </div>

                <div className="sb-ecosystem-node">
                  <Database size={20} />
                  <strong>Data Systems</strong>
                  <span>Existing information</span>
                </div>
              </div>
            </div>

            <div className="sb-ecosystem-connector">
              <span />
              <small>CONNECT</small>
              <span />
            </div>

            {/* INTELLIGENCE CORE */}
            <div className="sb-ecosystem-core">
              <div className="sb-core-orbit orbit-one" />
              <div className="sb-core-orbit orbit-two" />

              <div className="sb-core-center">
                <BrainCircuit size={32} />
                <span>SMARTBLUE</span>
                <strong>INTELLIGENCE CORE</strong>
                <small>
                  AI · GIS · Analytics · Prediction
                </small>
              </div>

              <div className="sb-core-pill pill-one">
                <Radar size={15} />
                Risk Detection
              </div>

              <div className="sb-core-pill pill-two">
                <BrainCircuit size={15} />
                AI Analysis
              </div>

              <div className="sb-core-pill pill-three">
                <MapPin size={15} />
                Spatial Risk
              </div>

              <div className="sb-core-pill pill-four">
                <TrendingUp size={15} />
                Prediction
              </div>
            </div>

            <div className="sb-ecosystem-connector">
              <span />
              <small>INTELLIGENCE</small>
              <span />
            </div>

            {/* MODULES */}
            <div className="sb-ecosystem-layer">
              <div className="sb-ecosystem-layer-label">
                <span>02</span>
                <strong>SMARTBLUE SOLUTIONS</strong>
                <small>
                  Specialised intelligence modules
                </small>
              </div>

              <div className="sb-ecosystem-modules">

                <Link
                  to="/solutions/smartdrain"
                  className="sb-ecosystem-module"
                >
                  <CloudRain size={21} />
                  <div>
                    <strong>SmartDrain AI</strong>
                    <span>
                      Predictive drainage & flood intelligence
                    </span>
                  </div>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/solutions/smartwaste"
                  className="sb-ecosystem-module"
                >
                  <Recycle size={21} />
                  <div>
                    <strong>SmartWaste</strong>
                    <span>
                      Waste intelligence & circular systems
                    </span>
                  </div>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/solutions/blue-economy"
                  className="sb-ecosystem-module"
                >
                  <Waves size={21} />
                  <div>
                    <strong>Blue Economy</strong>
                    <span>
                      Coastal & marine intelligence
                    </span>
                  </div>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/solutions/gis"
                  className="sb-ecosystem-module"
                >
                  <Map size={21} />
                  <div>
                    <strong>GIS Intelligence</strong>
                    <span>
                      Spatial mapping & environmental assets
                    </span>
                  </div>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/intelligence"
                  className="sb-ecosystem-module"
                >
                  <BrainCircuit size={21} />
                  <div>
                    <strong>Climate Intelligence</strong>
                    <span>
                      AI analytics & environmental forecasting
                    </span>
                  </div>
                  <ArrowRight size={16} />
                </Link>

              </div>
            </div>

            <div className="sb-ecosystem-connector">
              <span />
              <small>ACT</small>
              <span />
            </div>

            {/* ACTION */}
            <div className="sb-ecosystem-action">

              <div className="sb-action-heading">
                <span>03</span>
                <div>
                  <strong>FROM INTELLIGENCE TO ACTION</strong>
                  <small>
                    Turning environmental insight into coordinated decisions
                  </small>
                </div>
              </div>

              <div className="sb-action-grid">
                <div>
                  <ShieldCheck size={20} />
                  <strong>Prioritise</strong>
                  <span>Identify what needs attention first.</span>
                </div>

                <div>
                  <Gauge size={20} />
                  <strong>Decide</strong>
                  <span>Support evidence-based decisions.</span>
                </div>

                <div>
                  <Users size={20} />
                  <strong>Coordinate</strong>
                  <span>Connect institutions and communities.</span>
                </div>

                <div>
                  <Zap size={20} />
                  <strong>Respond</strong>
                  <span>Move from insight to intervention.</span>
                </div>
              </div>

            </div>

          </div>

          <div className="sb-ecosystem-outcome">
            <div>
              <Sparkles size={18} />
              <span>
                THE SMARTBLUE DIFFERENCE
              </span>
            </div>

            <strong>
              Don't just collect environmental data.
              <span> Turn it into intelligence that drives action.</span>
            </strong>
          </div>

        </div>
      </section>

      {/* PLATFORM */}
      <section className="sb-section sb-platform">
        <div className="sb-container">
          <div className="sb-section-heading">
            <div>
              <span className="sb-kicker">THE SMARTBLUE ENGINE</span>
              <h2>
                From scattered environmental data
                <span> to intelligent action.</span>
              </h2>
            </div>

            <p>
              Environmental information is often fragmented across
              departments, communities, sensors, maps and reports. SmartBlue
              connects these sources into one intelligence ecosystem.
            </p>
          </div>

          <div className="sb-intelligence-flow">
            {intelligenceSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className="sb-flow-card" key={step.number}>
                  <div className="sb-flow-number">{step.number}</div>
                  <div className="sb-flow-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  {index < intelligenceSteps.length - 1 && (
                    <ArrowRight className="sb-flow-arrow" size={19} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="sb-section sb-solutions">
        <div className="sb-container">
          <div className="sb-section-heading centered">
            <span className="sb-kicker">ONE ECOSYSTEM</span>

            <h2>
              Intelligence for the
              <span> challenges that matter.</span>
            </h2>

            <p>
              SmartBlue is designed as a modular platform. Organisations can
              start with one environmental challenge and expand into a
              connected intelligence ecosystem.
            </p>
          </div>

          <div className="sb-solutions-grid">
            {solutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <Link
                  to={solution.href}
                  className="sb-solution-card"
                  key={solution.title}
                >
                  <div className="sb-solution-icon">
                    <Icon size={24} />
                  </div>

                  <div className="sb-solution-label">{solution.label}</div>

                  <h3>{solution.title}</h3>

                  <p>{solution.description}</p>

                  <div className="sb-solution-link">
                    Explore solution
                    <ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE INTELLIGENCE */}
      <section className="sb-section sb-live-section">
        <div className="sb-container">
          <div className="sb-live-panel">
            <div className="sb-live-copy">
              <span className="sb-kicker">ENVIRONMENTAL COMMAND CENTER</span>

              <h2>
                One operational view of
                <span> environmental reality.</span>
              </h2>

              <p>
                SmartBlue brings environmental indicators, spatial data,
                sensors, alerts and AI-generated insights into a unified
                operational view.
              </p>

              <div className="sb-live-features">
                <div>
                  <Radar size={18} />
                  <span>Real-time environmental monitoring</span>
                </div>

                <div>
                  <MapPin size={18} />
                  <span>Location-based risk intelligence</span>
                </div>

                <div>
                  <BrainCircuit size={18} />
                  <span>AI-assisted decision support</span>
                </div>

                <div>
                  <Activity size={18} />
                  <span>Continuous system health monitoring</span>
                </div>
              </div>

              <Link to="/platform" className="sb-text-link">
                Explore the command platform
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="sb-analytics">
              <div className="sb-analytics-header">
                <div>
                  <span>REGIONAL ENVIRONMENTAL STATUS</span>
                  <strong>Coastal Monitoring Zone</strong>
                </div>

                <div className="sb-analytics-live">
                  <Wifi size={14} />
                  Connected
                </div>
              </div>

              <div className="sb-risk-row">
                <div className="sb-risk-ring">
                  <strong>72</strong>
                  <span>/100</span>
                </div>

                <div>
                  <span>ENVIRONMENTAL RISK INDEX</span>
                  <strong>Moderate exposure</strong>
                  <small>
                    AI models indicate increased monitoring requirements.
                  </small>
                </div>
              </div>

              <div className="sb-bars">
                <div>
                  <span>Flood exposure</span>
                  <i>
                    <b style={{ width: "68%" }} />
                  </i>
                  <strong>68%</strong>
                </div>

                <div>
                  <span>Waste pressure</span>
                  <i>
                    <b style={{ width: "46%" }} />
                  </i>
                  <strong>46%</strong>
                </div>

                <div>
                  <span>Coastal health</span>
                  <i>
                    <b style={{ width: "81%" }} />
                  </i>
                  <strong>81%</strong>
                </div>

                <div>
                  <span>System connectivity</span>
                  <i>
                    <b style={{ width: "94%" }} />
                  </i>
                  <strong>94%</strong>
                </div>
              </div>

              <div className="sb-ai-insight">
                <BrainCircuit size={18} />

                <div>
                  <span>AI INSIGHT</span>
                  <strong>
                    Prioritise drainage monitoring in high-exposure zones.
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESILIENCE */}
      <section className="sb-section sb-resilience">
        <div className="sb-container sb-resilience-grid">
          <div>
            <span className="sb-kicker">COMMUNITY RESILIENCE</span>

            <h2>
              Technology is powerful when
              <span> communities can use it.</span>
            </h2>

            <p>
              SmartBlue is designed beyond dashboards. The platform connects
              institutions, field teams and communities so environmental
              intelligence can become local action.
            </p>

            <div className="sb-resilience-list">
              <div>
                <ShieldCheck size={19} />
                <div>
                  <strong>Prepared communities</strong>
                  <span>Better awareness of local environmental risks.</span>
                </div>
              </div>

              <div>
                <Users size={19} />
                <div>
                  <strong>Connected institutions</strong>
                  <span>Shared intelligence across organisations and teams.</span>
                </div>
              </div>

              <div>
                <Globe2 size={19} />
                <div>
                  <strong>Scalable intelligence</strong>
                  <span>Designed to grow from local pilots to wider regions.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="sb-resilience-visual">
            <div className="sb-network-ring ring-one" />
            <div className="sb-network-ring ring-two" />
            <div className="sb-network-ring ring-three" />

            <div className="sb-network-center">
              <Waves size={31} />
              <strong>SMARTBLUE</strong>
              <span>Shared intelligence</span>
            </div>

            <div className="sb-network-node node-a">
              <Map size={17} />
              <span>GIS</span>
            </div>

            <div className="sb-network-node node-b">
              <BrainCircuit size={17} />
              <span>AI</span>
            </div>

            <div className="sb-network-node node-c">
              <Satellite size={17} />
              <span>Satellite</span>
            </div>

            <div className="sb-network-node node-d">
              <Users size={17} />
              <span>Community</span>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="sb-section sb-impact">
        <div className="sb-container">
          <div className="sb-section-heading centered">
            <span className="sb-kicker">WHY IT MATTERS</span>

            <h2>
              Better intelligence creates
              <span> better environmental outcomes.</span>
            </h2>

            <p>
              SmartBlue is built to support practical climate adaptation,
              environmental protection, community resilience and sustainable
              development.
            </p>
          </div>

          <div className="sb-impact-grid">
            {impactAreas.map((item, index) => (
              <div className="sb-impact-card" key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT SERVES */}
      <section className="sb-section sb-audience">
        <div className="sb-container">
          <div className="sb-audience-panel">
            <div>
              <span className="sb-kicker">BUILT FOR COLLABORATION</span>

              <h2>
                One intelligence platform.
                <span> Many environmental missions.</span>
              </h2>

              <p>
                SmartBlue can support governments, communities,
                organisations, researchers and development partners working
                toward more resilient and sustainable places.
              </p>
            </div>

            <div className="sb-audience-list">
              {audiences.map((audience) => (
                <div key={audience}>
                  <CheckCircle2 size={17} />
                  {audience}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCALE */}
      <section className="sb-section sb-scale">
        <div className="sb-container">
          <div className="sb-scale-inner">
            <div>
              <span className="sb-kicker">DESIGNED TO SCALE</span>

              <h2>
                Start local.
                <span> Think regional.</span>
              </h2>

              <p>
                SmartBlue can begin with a specific environmental challenge,
                pilot it in a community or county, learn from the data and
                progressively expand the intelligence network.
              </p>
            </div>

            <div className="sb-scale-path">
              <div>
                <strong>01</strong>
                <span>Community</span>
              </div>
              <ArrowRight size={18} />
              <div>
                <strong>02</strong>
                <span>County</span>
              </div>
              <ArrowRight size={18} />
              <div>
                <strong>03</strong>
                <span>National</span>
              </div>
              <ArrowRight size={18} />
              <div>
                <strong>04</strong>
                <span>Regional</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="sb-final-cta">
        <div className="sb-cta-glow" />

        <div className="sb-container">
          <div className="sb-final-content">
            <span className="sb-kicker">THE NEXT GENERATION OF ENVIRONMENTAL INTELLIGENCE</span>

            <h2>
              Let's build a more
              <span> resilient planet.</span>
            </h2>

            <p>
              Explore SmartBlue and discover how connected environmental
              intelligence can help your organisation move from reacting to
              risk to anticipating it.
            </p>

            <div className="sb-hero-actions">
              <Link to="/register" className="sb-button sb-button-primary">
                Get started with SmartBlue
                <ArrowRight size={18} />
              </Link>

              <Link to="/contact" className="sb-button sb-button-secondary">
                Talk to our team
                <ChevronRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function DropletIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2.5S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.5-7-12.5Z" />
    </svg>
  );
}
