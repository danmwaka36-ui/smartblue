import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Camera,
  ChevronRight,
  CircleAlert,
  Cpu,
  Leaf,
  MapPinned,
  Network,
  Radio,
  Trash2,
  Waves,
} from "lucide-react";

import {
  aiInsights,
  environmentalAlerts,
  intelligenceMetrics,
  sensorNodes,
} from "../../services/intelligence/mockData";

import EnvironmentalBriefing from "../../components/dashboard/EnvironmentalBriefing";

import "./dashboard.css";


const statusClass = (status: string) =>
  `status-${status}`;


export default function Dashboard() {


  return (

    <div className="smartblue-dashboard">


      {/* =========================================
          ENVIRONMENTAL INTELLIGENCE BRIEFING
      ========================================= */}

      <EnvironmentalBriefing />



      {/* =========================================
          PLATFORM STATUS
      ========================================= */}


      <section className="platform-status-bar">


        <div className="platform-status-item">

          <div className="platform-status-icon">

            <Radio size={19}/>

          </div>


          <div>

            <span>
              Platform Status
            </span>

            <strong>
              All systems operational
            </strong>

          </div>

        </div>



        <div className="platform-status-divider"/>



        <div className="platform-status-item">


          <div className="platform-live-indicator">

            <span/>

          </div>


          <div>

            <span>
              Intelligence Network
            </span>

            <strong>
              Live Monitoring
            </strong>

          </div>


        </div>



        <div className="platform-status-divider"/>



        <div className="platform-status-item">


          <div className="platform-status-icon">

            <Cpu size={19}/>

          </div>


          <div>

            <span>
              IoT Network
            </span>

            <strong>
              Sensors Connected
            </strong>

          </div>


        </div>


      </section>





      {/* =========================================
          INTELLIGENCE METRICS
      ========================================= */}



      <section className="metrics-grid">


        {
          intelligenceMetrics.map(
            (metric,index)=>{


              const icons = [

                <Leaf size={22}/>,
                <AlertTriangle size={22}/>,
                <Network size={22}/>,
                <MapPinned size={22}/>

              ];


              return (

                <article
                  className="metric-card"
                  key={metric.id}
                >


                  <div
                    className={
                      `metric-icon ${statusClass(
                        metric.status
                      )}`
                    }
                  >

                    {icons[index]}

                  </div>



                  <div className="metric-content">


                    <span>
                      {metric.label}
                    </span>


                    <strong>
                      {metric.value}
                    </strong>



                    {
                      metric.change && (

                        <small
                          className={
                            metric.trend==="up"
                            ?
                            "trend-up"
                            :
                            metric.trend==="down"
                            ?
                            "trend-down"
                            :
                            "trend-neutral"
                          }
                        >


                          {
                            metric.trend==="up" &&
                            <ArrowUpRight size={14}/>
                          }


                          {
                            metric.trend==="down" &&
                            <ArrowDownRight size={14}/>
                          }


                          {metric.change}


                        </small>

                      )
                    }


                  </div>



                  <p>
                    {metric.description}
                  </p>


                </article>

              );

            }
          )
        }


      </section>





      {/* =========================================
          MAIN INTELLIGENCE NETWORK
      ========================================= */}



      <section className="intelligence-layout">


        <div className="intelligence-main">



          <div className="section-heading">


            <div>

              <span className="section-kicker">
                SYSTEM OVERVIEW
              </span>


              <h2>
                Environmental Intelligence Network
              </h2>


            </div>



            <button className="text-action">

              Open Command Center

              <ChevronRight size={17}/>

            </button>


          </div>





          <div className="ecosystem-grid">



            <article className="ecosystem-card smartdrain">


              <div className="ecosystem-icon">

                <Waves size={24}/>

              </div>


              <div className="ecosystem-content">


                <span>
                  SMARTDRAIN
                </span>


                <h3>
                  Flood Intelligence
                </h3>


                <p>
                  Monitor drainage systems,
                  water levels and climate risks.
                </p>


              </div>


              <div className="ecosystem-footer">

                <span className="module-live">

                  <span className="pulse-dot"/>

                  Monitoring Ready

                </span>


                <ChevronRight size={18}/>

              </div>


            </article>





            <article className="ecosystem-card smartbins">


              <div className="ecosystem-icon">

                <Trash2 size={24}/>

              </div>


              <div className="ecosystem-content">


                <span>
                  SMARTBINS
                </span>


                <h3>
                  Waste Intelligence
                </h3>


                <p>
                  Smart waste monitoring,
                  segregation and collection analytics.
                </p>


              </div>



              <div className="ecosystem-footer">


                <span className="module-live">

                  <span className="pulse-dot"/>

                  Intelligence Ready

                </span>


                <ChevronRight size={18}/>


              </div>


            </article>





            <article className="ecosystem-card blueeconomy">


              <div className="ecosystem-icon">

                <Leaf size={24}/>

              </div>


              <div className="ecosystem-content">


                <span>
                  BLUE ECONOMY
                </span>


                <h3>
                  Coastal Intelligence
                </h3>


                <p>
                  Biodiversity,
                  mangrove and marine ecosystem monitoring.
                </p>


              </div>


              <div className="ecosystem-footer">


                <span className="module-live">

                  <span className="pulse-dot"/>

                  Monitoring Ready

                </span>


                <ChevronRight size={18}/>


              </div>


            </article>


          </div>






          {/* SENSOR NETWORK */}



          <div className="sensor-panel">


            <div className="panel-heading">


              <div>


                <div className="panel-title">


                  <Cpu size={19}/>


                  <h2>
                    IoT Sensor Network
                  </h2>


                </div>


                <p>
                  ESP32, ESP32-CAM,
                  environmental and biodiversity devices.
                </p>


              </div>


              <div className="network-status">

                <span className="pulse-dot"/>

                {sensorNodes.length} nodes online

              </div>


            </div>





            <div className="sensor-list">


              {
                sensorNodes.map(sensor=>(


                  <article
                    className="sensor-row"
                    key={sensor.id}
                  >


                    <div className="sensor-type">


                      {
                        sensor.type==="camera" &&
                        <Camera size={19}/>
                      }


                      {
                        sensor.type==="water" &&
                        <Waves size={19}/>
                      }


                      {
                        sensor.type==="waste" &&
                        <Trash2 size={19}/>
                      }


                      {
                        sensor.type==="biodiversity" &&
                        <Leaf size={19}/>
                      }


                      {
                        sensor.type==="environmental" &&
                        <Activity size={19}/>
                      }


                    </div>



                    <div className="sensor-info">

                      <strong>
                        {sensor.name}
                      </strong>

                      <span>
                        {sensor.location}
                      </span>

                    </div>



                    <div className="sensor-reading">

                      <strong>
                        {sensor.value}
                      </strong>

                      <span>
                        {sensor.lastReading}
                      </span>


                    </div>



                    <div className="sensor-status">

                      <span/>

                      {sensor.status}

                    </div>


                  </article>


                ))
              }


            </div>


          </div>



        </div>





        {/* =========================================
             AI INTELLIGENCE SIDEBAR
        ========================================= */}


        <aside className="intelligence-sidebar">



          <section className="ai-panel">


            <div className="ai-panel-header">


              <div className="ai-icon">

                <BrainCircuit size={22}/>

              </div>


              <div>

                <span>
                  SMARTBLUE AI
                </span>


                <h2>
                  Intelligence Engine
                </h2>


              </div>



            </div>




            <p className="ai-intro">

              AI-assisted environmental
              interpretation and decision support.

            </p>



            <div className="ai-insights-list">


              {
                aiInsights.map(insight=>(


                  <article
                    className={`ai-insight priority-${insight.priority}`}
                    key={insight.id}
                  >


                    <div className="insight-top">

                      <span>
                        {insight.category}
                      </span>


                      <strong>
                        {insight.confidence}%
                      </strong>


                    </div>


                    <h3>
                      {insight.title}
                    </h3>


                    <p>
                      {insight.summary}
                    </p>


                  </article>


                ))
              }


            </div>



          </section>





          <section className="alerts-panel">


            <div className="panel-title">

              <CircleAlert size={19}/>

              <h2>
                Priority Alerts
              </h2>

            </div>



            <div className="alert-list">


              {
                environmentalAlerts.map(alert=>(


                  <article
                    className="alert-item"
                    key={alert.id}
                  >


                    <div className={`alert-severity severity-${alert.severity}`}/>


                    <div className="alert-content">


                      <div className="alert-meta">

                        <span>
                          {alert.source}
                        </span>


                        <time>
                          {alert.timestamp}
                        </time>


                      </div>


                      <h3>
                        {alert.title}
                      </h3>


                      <p>
                        {alert.location}
                      </p>


                    </div>


                  </article>


                ))
              }


            </div>


          </section>



        </aside>



      </section>


    </div>

  );

}