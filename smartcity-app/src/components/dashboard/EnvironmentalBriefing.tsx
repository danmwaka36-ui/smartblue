import {
  CalendarDays,
  Clock3,
  CloudSun,
  Droplets,
  MapPin,
  Wind,
} from "lucide-react";

import { useAuth } from "../../app/providers/AuthProvider";
import { useEnvironmentalContext } from "../../hooks/useEnvironmentalContext";

import "./EnvironmentalBriefing.css";


export default function EnvironmentalBriefing() {

  const { user } = useAuth();

  const {
    greeting,
    userName,
    time,
    date,
    weather,
    loadingWeather,
  } = useEnvironmentalContext({
    userName:
      user?.displayName,
  });


  return (
    <section className="environmental-briefing">

      <div className="briefing-main">

        <div className="briefing-greeting">

          <span className="briefing-label">
            SMARTBLUE ENVIRONMENTAL INTELLIGENCE
          </span>

          <h1>
            {greeting},{" "}
            {userName}
            {" "}👋
          </h1>


          <p>
            Real-time ecosystem monitoring,
            climate intelligence and coastal
            resilience insights.
          </p>


          <div className="briefing-time">

            <span>
              <CalendarDays size={16}/>
              {date}
            </span>


            <span>
              <Clock3 size={16}/>
              {time} EAT
            </span>

          </div>

        </div>



        <div className="weather-card">

          <div className="weather-header">

            <CloudSun size={28}/>

            <div>
              <span>
                CURRENT CONDITIONS
              </span>

              <strong>
                {weather?.location ||
                "Mombasa Coastal Region"}
              </strong>
            </div>

          </div>


          {
            loadingWeather ? (

              <p>
                Reading environmental sensors...
              </p>

            ) : (

              <>

              <h2>
                {weather?.temperature ?? "--"}°C
              </h2>


              <p>
                {weather?.weatherLabel}
              </p>


              <div className="weather-details">

                <span>
                  <Droplets size={15}/>
                  {weather?.humidity ?? "--"}%
                </span>


                <span>
                  <Wind size={15}/>
                  {weather?.windSpeed ?? "--"} km/h
                </span>


                <span>
                  <MapPin size={15}/>
                  Coastal Kenya
                </span>


              </div>

              </>

            )
          }


        </div>

      </div>

    </section>
  );
}