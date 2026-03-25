import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Hero from "./components/Hero";
import NosServices from "./Pages/NosService";
import Galerie from "./Pages/Galerie";
import Apropos from "./Pages/Apropos";
import Contact from "./Pages/Contact";
import Panie from "./Pages/Panie";
import Gallery from "./components/Gallery";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Footer from "./components/Footer";
import "./App.css";

import logo from "./assets/LOGO.jpg";

const Logo = [
  {
    id: "1",
    src: logo,
    alt: "aewrxctvygbuhnij,k",
  },
];
const Home = () => (
  <>
    <Hero />
    <Services />
    <Portfolio />
    <Gallery />
  </>
);

function App() {
  return (
    <div className="App">
      <header className="main-header">
        <div className="main-logo">
          <Link to="/">
            {Logo.map((item) => (
              <article key={item.id}>
                <img src={item.src} alt={item.alt} className="logo" />
              </article>
            ))}
          </Link>
        </div>
        <nav className="main-nav">
          <ul className="nav-list">
            <li>
              <Link className="link" to="/">
                Accueil
              </Link>
            </li>
            <li>
              <Link className="link" to="/Apropos">
                À Propos
              </Link>
            </li>
            <li>
              <Link className="link" to="/Servicede">
                Nos Services
              </Link>
            </li>
            <li>
              <Link className="link" to="/Galerie">
                Galerie
              </Link>
            </li>
            <li>
              <Link className="link" to="/Contact">
                Contact
              </Link>
            </li>
            <li>
              <Link className="panie-link" to="/Panie">
                Panier 🛒
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* ROUTES */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Apropos" element={<Apropos />} />
          <Route path="/Servicede" element={<NosServices />} />
          <Route path="/Galerie" element={<Galerie />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Panie" element={<Panie />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
