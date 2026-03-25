import React from "react";

const Hero = () => {
  return (
    <section className="home">
      <div className="logo-container">
        <h1>Bienvenue à Blessed Electro Distribution</h1>
        <p className="texte-resentation">
          L'art de la couture, sublimé pour vous. Découvrez des créations
          uniques et un savoir-faire d'exception.
        </p>
        <div className="hero-button">
          <a href="#service" className="btn1">
            Découvrir nos services
          </a>
          <a href="/contact" className="btn2">
            Contactez-nous maintenant
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
