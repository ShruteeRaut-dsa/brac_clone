import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Common/Navbar";
import Hero from "./Components/Home/Hero";
import WhoWeAre from "./Components/Home/WhoWeAre";
import UnlockingPotential from "./Components/Home/Unlockingpotentia";
import OurSolutionEcosystem from "./Components/Home/OurSolutionEcosystem";
import GlobalImpact from "./Components/Home/GlobalImpact";
import LatestFromUs from "./Components/Home/LatestfromUs";
import VideoHero from "./Components/Home/VideoHero";
import LetsKeepInTouch from "./Components/Home/LetsKeepInTouch";
import Footer from "./Components/Common/Footer";

import AboutUs from "./Components/pages/AboutUs"; // ✅ IMPORTANT

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <WhoWeAre />
              <UnlockingPotential />
              <OurSolutionEcosystem />
              <GlobalImpact />
              <LatestFromUs />
              <VideoHero />
              <LetsKeepInTouch />
            </>
          }
        />

        {/* About Page */}
        <Route path="/aboutus" element={<AboutUs />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;