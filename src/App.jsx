import { useState, useEffect } from "react";
import AOS from "aos";
import "./App.css";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Footer from "./components/Footer";
// import ProductCard from "./components/ProductCard";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
  });
}, []);
  return (
    <div className={darkMode ? "app dark" : "app"}>
    <Navbar  darkMode={darkMode} setDarkMode={setDarkMode} />
    <Hero />
    <Products />
    <Pricing />
    <Testimonials />
    <FAQ />
    <Contact />
    <Footer />
    <BackToTop />
  </div>
  );
}

export default App;