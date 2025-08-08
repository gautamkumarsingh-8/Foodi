import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { BrowserRouter } from "react-router-dom";
import Hero from "./components/Hero/Hero";
import Catagories from "./components/Catagories/Catagories";
import Menu from "./components/Menu/Menu";
import Aboutus from "./components/Aboutus/Aboutus";
import Services from "./components/Services/Services";
import Footer from "./components/Footer/Footer";
function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Hero />
        <Catagories />
        <Menu />
        <Aboutus />
        <Services />
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
