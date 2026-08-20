import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import {
  AuthProvider,
} from "./app/providers/AuthProvider";

import {
  ProtectedRoute,
} from "./app/routes/ProtectedRoute";

import AppLayout from "./layouts/AppLayout";

import Dashboard from "./pages/dashboard/Dashboard";
import Workspace from "./pages/platform/Workspace";

import PublicLayout from "./pages/public/PublicLayout";
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Platform from "./pages/public/Platform";
import Solutions from "./pages/public/Solutions";
import Resilience from "./pages/public/Resilience";
import Intelligence from "./pages/public/Intelligence";
import Impact from "./pages/public/Impact";
import Pricing from "./pages/public/Pricing";
import Contact from "./pages/public/Contact";

import SmartDrain from "./pages/public/solutions/SmartDrain";
import SmartWaste from "./pages/public/solutions/SmartWaste";
import BlueEconomy from "./pages/public/solutions/BlueEconomy";
import ClimateIntelligence from "./pages/public/solutions/ClimateIntelligence";
import GIS from "./pages/public/solutions/GIS";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyEmail from "./pages/auth/VerifyEmail";


function App() {

  return (

    <BrowserRouter>

      <AuthProvider>

        <Routes>


          {/* =========================================
              SMARTBLUE PUBLIC WEBSITE
          ========================================= */}

          <Route element={<PublicLayout />}>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/platform"
              element={<Platform />}
            />

            <Route
              path="/solutions"
              element={<Solutions />}
            />

            <Route
              path="/resilience"
              element={<Resilience />}
            />

            <Route
              path="/intelligence"
              element={<Intelligence />}
            />

            <Route
              path="/impact"
              element={<Impact />}
            />

            <Route
              path="/pricing"
              element={<Pricing />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />


            {/* SOLUTION PAGES */}

            <Route
              path="/solutions/smartdrain"
              element={<SmartDrain />}
            />

            <Route
              path="/solutions/smartwaste"
              element={<SmartWaste />}
            />

            <Route
              path="/solutions/blue-economy"
              element={<BlueEconomy />}
            />

            <Route
              path="/solutions/climate-intelligence"
              element={<ClimateIntelligence />}
            />

            <Route
              path="/solutions/gis"
              element={<GIS />}
            />

          </Route>



          {/* =========================================
              AUTHENTICATION
          ========================================= */}

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/verify-email"
            element={<VerifyEmail />}
          />



          {/* =========================================
              SMARTBLUE COMMAND PLATFORM
          ========================================= */}


          <Route

            path="/dashboard"

            element={
              <ProtectedRoute>

                <AppLayout />

              </ProtectedRoute>
            }

          >

            <Route
              index
              element={<Dashboard />}
            />


            {/* CHILD ROUTES - NO LEADING SLASH */}

            <Route
              path="gis"
              element={<Workspace />}
            />

            <Route
              path="ai"
              element={<Workspace />}
            />

            <Route
              path="alerts"
              element={<Workspace />}
            />

            <Route
              path="smartdrain"
              element={<Workspace />}
            />

            <Route
              path="smartbins"
              element={<Workspace />}
            />

            <Route
              path="biodiversity"
              element={<Workspace />}
            />

            <Route
              path="blue-economy"
              element={<Workspace />}
            />

            <Route
              path="devices"
              element={<Workspace />}
            />

            <Route
              path="analytics"
              element={<Workspace />}
            />

            <Route
              path="reports"
              element={<Workspace />}
            />

            <Route
              path="settings"
              element={<Workspace />}
            />


          </Route>




          {/* =========================================
              FALLBACK
          ========================================= */}

          <Route

            path="*"

            element={
              <Navigate
                to="/"
                replace
              />
            }

          />


        </Routes>

      </AuthProvider>

    </BrowserRouter>

  );

}


export default App;