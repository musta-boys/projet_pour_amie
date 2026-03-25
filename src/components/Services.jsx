import React, { useEffect, useRef } from "react";

import image1 from "../assets/IMG-20260224-WA0014.jpg";
import image2 from "../assets/IMG-20260224-WA0015.jpg";
import image3 from "../assets/IMG-20260224-WA0016.jpg";
import image4 from "../assets/IMG-20260224-WA0017.jpg";
import image5 from "../assets/IMG-20260224-WA0018.jpg";
import image6 from "../assets/IMG-20260224-WA0019.jpg";

const serviceData = [
  {
    id: "1",
    title: "Gaines & accessoires",
    src: image1,
    desc: "Gaines électriques et accessoires utilisés pour protéger et organiser lesfiles électriques lors dees installations domestiques ou industrielles.",
  },
  {
    id: "2",
    title: "Lampes & luminaires",
    src: image2,
    desc: "Lampes LED et luminaires modernes Conçus Pour Fournir Un ÉclairageEfficace ,économique et durable pour les maisons, bureaux et commerces.",
  },
  {
    id: "3",
    title: "Disjoncteurs",
    src: image3,
    desc: " Disjoncteur sélectriques Servant à protéger les installations contre les surcharge set les courts-circuit sa fin d'assurer la sécurité duré seau électrique.",
  },
  {
    id: "4",
    title: "Cable électriques",
    src: image4,
    desc: "Câble sélectriques de différentes tailles utilisés pour transporter l’énergie électrique dans les installations résidentielles et industrielles.",
  },
  {
    id: "5",
    title: "Prises & interrupteurs",
    src: image5,
    desc: "Prise sélectriques et interrupteurs permettant deconnecter les appareils et de contrôler l’alimentation électrique dans un bâtiment.",
  },
  {
    id: "6",
    title: "Matériel industriel",
    src: image6,
    desc: "Équipements et accessoire électriques industriels utilisés pour les installations électriques professionnelles et les systèmes de distribution d’énergie.",
  },
];
const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current.querySelectorAll(".hidden");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="Service" id="service" ref={sectionRef}>
      <h2 className="hidden">Les article Disponble</h2>
      <p className="hidden">Découvrez l'étendue des notres services</p>
      <div className="service-container">
        {serviceData.map((item, i) => (
          <article
            key={item.id}
            className="service-card hidden"
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            <img
              src={item.src}
              alt={item.title}
              className="service-image"
              style={{ borderRadius: "15px" }}
            />
            <h3>{item.title}</h3>
            <p style={{ color: "white" }}>{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
