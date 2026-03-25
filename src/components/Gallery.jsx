import React, { useState } from "react";
import image1 from "../assets/IMG-20260222-WA0008.jpg";
import image2 from "../assets/IMG-20260222-WA0009.jpg";
import image3 from "../assets/IMG-20260222-WA0010.jpg";
import image4 from "../assets/IMG-20260222-WA0011.jpg";
import image5 from "../assets/IMG-20260222-WA0012.jpg";
import image6 from "../assets/IMG-20260222-WA0013.jpg";
import image7 from "../assets/IMG-20260222-WA0014.jpg";
import image8 from "../assets/IMG-20260222-WA0015(1).jpg";
import image9 from "../assets/IMG-20260222-WA0016.jpg";
import image10 from "../assets/IMG-20260222-WA0017.jpg";

const initialGallery = [
  {
    id: "1",
    src: image1,
    title: "Interrupteur mural simple",
    desc: "pour allumer ou éteindre une lampe ",
    tags: ["Detaille"],
  },
  {
    id: "2",
    src: image2,
    title: "Prise électrique murale(prise de courant)",
    desc: "Pour brancher les appareils électriques.",
    tags: ["Detaille"],
  },
  {
    id: "3",
    src: image3,
    title: "Ensemble prise encastrable ",
    desc: "Prise installée dans un mur ou une boite électrique.",
    tags: ["Detaille"],
  },
  {
    id: "4",
    src: image4,
    title: "Disjoncteur modulaire",
    desc: "Appareil de protection contre le courts-circuits et surcharges.",
    tags: ["Detaille"],
  },
  {
    id: "5",
    src: image5,
    title: "Douile pour ampoule/ support de lampe",
    desc: "Sert à fixer une ampoule",
    tags: ["Detaille"],
  },
  {
    id: "6",
    src: image6,
    title: "Cable électrique rigide",
    desc: "Fil conducteur pour l'installation électrique",
    tags: ["Detaille"],
  },
  {
    id: "7",
    src: image7,
    title: "Interrupteur double",
    desc: "Premet de controles deux lampes.",
    tags: ["Detaille"],
  },
  {
    id: "8",
    src: image8,
    title: "Boite d'encastrement électrique",
    desc: "Boite utilisée dans le mur pour installer interrupteurs ou prises.",
    tags: ["Detaille"],
  },
  {
    id: "9",
    src: image9,
    title: "Prise électrique multiprise",
    desc: "Prise renforcée",
    tags: ["Detaille"],
  },
  {
    id: "10",
    src: image10,
    title: "Gaine électrique ICTA (tube de protection pour cable)",
    desc: "Protège les fils électriques dans les murs ou sols",
    tags: ["Detaille"],
  },
];

const Gallery = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const ajouterAuPanier = (produit) => {
    const panierExistant = JSON.parse(localStorage.getItem("monPanier")) || [];
    const nouveauPanier = [...panierExistant, produit];
    localStorage.setItem("monPanier", JSON.stringify(nouveauPanier));
    alert(`${produit.title} ajouté au panier !`);
  };

  const filteredData = initialGallery.filter((item) => {
    const matchesSearch = item.desc
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter =
      filter === "" || item.desc.toLowerCase().includes(filter.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  return (
    <section id="gallery" className="Service">
      <h2 className="hidden">Galerie</h2>
      <div
        className="gallery-controls"
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Rechercher un modèle..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ddd",
            color: "#243955",
          }}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "10px", color: "#243955" }}
        >
          <option value="">Tous les styles</option>
          <option value="appareils">appareils</option>
          <option value="allumer">allumer</option>
          <option value="interrupteurs">interrupteurs</option>
        </select>
        <button
          onClick={() => {
            setSearch("");
            setFilter("");
          }}
          style={{ color: "#243955", fontWeight: "900" }}
        >
          Effacer
        </button>
      </div>

      <div className="service-container">
        {filteredData.map((item) => (
          <article key={item.id} className="service-card">
            <img
              src={item.src}
              alt={item.title}
              className="service-image"
              style={{ width: "100%", borderRadius: "20px" }}
            />
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
            <div
              className="btn-primary"
              style={{ display: "flex", gap: "10px", marginTop: "10px" }}
            >
              <button className="tag-btn">{item.tags[0]}</button>
              <button className="add-btn" onClick={() => ajouterAuPanier(item)}>
                Ajouter au panier
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
