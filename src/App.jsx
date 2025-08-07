import React from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import TrustedClients from "./components/TrustedClients";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Hero />
      <About />
      <Features />
      <TrustedClients />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
