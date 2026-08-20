import {
  Bell,
  Menu,
  Search,
  ShieldCheck,
  Wifi,
  MapPin,
  CloudSun,
} from "lucide-react";

import { useAuth } from "../../app/providers/AuthProvider";

interface TopbarProps {
  onMenuClick?: () => void;
}


export default function Topbar({
  onMenuClick,
}: TopbarProps) {

  const { user } = useAuth();


  return (

    <header className="smartblue-topbar">


      {/* LEFT SECTION */}

      <div className="topbar-left">


        <button
          type="button"
          className="mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Open SmartBlue navigation"
        >
          <Menu size={22}/>
        </button>



        {/* SMARTBLUE BRAND */}

        <div className="smartblue-brand">


          <div className="smartblue-logo">

            SB

          </div>


          <div className="smartblue-brand-text">

            <strong>
              SMARTBLUE
            </strong>

            <span>
              Climate Intelligence Platform
            </span>

          </div>


        </div>





        {/* SEARCH */}

        <div className="topbar-search">


          <Search size={18}/>


          <input

            type="search"

            placeholder="Search sensors, locations, alerts..."

            aria-label="Search SmartBlue"

          />


          <kbd>
            CTRL K
          </kbd>


        </div>


      </div>





      {/* RIGHT SECTION */}


      <div className="topbar-right">





        {/* LOCATION */}

        <div className="environment-status">


          <MapPin size={17}/>


          <div>

            <span>
              Current Location
            </span>


            <strong>
              Mombasa Coast
            </strong>


          </div>


        </div>





        {/* WEATHER */}


        <div className="environment-status">


          <CloudSun size={18}/>


          <div>

            <span>
              Current Conditions
            </span>


            <strong>
              28°C • Clear
            </strong>


          </div>


        </div>







        {/* SYSTEM STATUS */}


        <div className="topbar-system-status">


          <span className="system-status-dot"/>


          <div>

            <strong>
              Systems Operational
            </strong>


            <span>

              <Wifi size={12}/>

              21 devices online

            </span>


          </div>


        </div>





        {/* AI STATUS */}


        <div className="topbar-ai-status">


          <ShieldCheck size={16}/>


          AI Ready


        </div>







        {/* NOTIFICATIONS */}


        <button

          type="button"

          className="topbar-icon-button notification-active"

          aria-label="Environmental alerts"

        >


          <Bell size={20}/>


        </button>








        {/* PROFILE */}


        <div className="topbar-profile">


          <div className="topbar-avatar">


            {(user?.displayName || "U")
              .charAt(0)
              .toUpperCase()}


          </div>



          <div className="topbar-user-info">


            <strong>

              {user?.displayName ||
              "SmartBlue User"}

            </strong>


            <span>

              {user?.role ||
              "Environmental Analyst"}

            </span>


          </div>



        </div>



      </div>


    </header>

  );

}