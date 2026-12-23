import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Home page components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Trending from "./components/Trending";
import MoreReasons from "./components/MoreReasons";
import FAQ from "./components/FAQ";
import ReadyToWatch from "./components/ReadyToWatch";
import Footer from "./components/Footer";

// Auth pages
import SignIn from "./components/SignIn";
import FinishSetup from "./components/FinishSetup";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Trending />
      <MoreReasons />
      <FAQ />
      <ReadyToWatch />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>

        {/* HOME PAGE */}
        <Route path="/" element={<Home />} />

        {/* FINISH SETUP PAGE */}
        <Route path="/finish-setup" element={<FinishSetup />} />

        {/* SIGN IN PAGE */}
        <Route path="/signin" element={<SignIn />} />

      </Routes>
    </Router>
  );
}

export default App;
