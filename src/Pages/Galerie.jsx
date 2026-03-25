import React, { useState } from "react";
import image1 from "../assets/IMG-20260224-WA0021.jpg";
import image2 from "../assets/IMG-20260224-WA0022.jpg";
import image3 from "../assets/IMG-20260224-WA0023.jpg";
import image4 from "../assets/IMG-20260224-WA0026(1).jpg";
import image5 from "../assets/IMG-20260224-WA0027(1).jpg";
import image6 from "../assets/IMG-20260224-WA0028.jpg";
import image7 from "../assets/IMG-20260224-WA0029.jpg";
import image8 from "../assets/IMG-20260224-WA0030.jpg";
import image9 from "../assets/IMG-20260224-WA0031.jpg";
import image10 from "../assets/IMG-20260224-WA0032.jpg";

const initialGallery = [
  {
    id: "1",
    src: image1,
    title: "Fil électrique ",
    desc: "interrupteurs",
  },
  {
    id: "2",
    src: image2,
    title: "Boite de disjoncteurs",
    desc: "interrupteurs",

    tags: ["interrupteurs"],
  },
  {
    id: "3",
    src: image3,
    title: "Interrupteur mural simple",
    desc: "appareils",
  },
  {
    id: "4",
    src: image4,
    title: "Contacteur modulaire",
    desc: "allumer",
  },
  {
    id: "5",
    src: image5,
    title: "Disjoncteur modulaire",
    desc: "interrupteurs",
  },
  {
    id: "6",
    src: image6,
    title: "Modules de protection",
    desc: "appareils",
  },
  {
    id: "7",
    src: image7,
    title: "Disjoncteur divisionnaire",
    desc: "allumer",
  },
  {
    id: "8",
    src: image8,
    title: "Ruban isolant électrique",
    desc: "interrupteurs",
  },
  {
    id: "9",
    src: image9,
    title: "Tableau électrique",
    desc: "allumer",
  },
  {
    id: "10",
    src: image10,
    title: "Lampe boule LED decorative",
    desc: "appareils",
  },
];

const Galerie = () => {
  const [filter, setFilter] = useState("tous");
  // const [filterInt, setFilterint] = useState("interrupteurs");
  const ajouterAuPanier = (item) => {
    const panierActuel = JSON.parse(localStorage.getItem("monPanier")) || [];

    const existeDeja = panierActuel.find((p) => p.id === item.id);

    if (!existeDeja) {
      const nouveauPanier = [...panierActuel, item];
      localStorage.setItem("monPanier", JSON.stringify(nouveauPanier));
      alert(`${item.title} a été ajouté à votre sélection !`);
    } else {
      alert("Cette article est déjà dans votre panier.");
    }
  };
  const filteredItems =
    filter === "tous"
      ? initialGallery
      : initialGallery.filter((item) =>
          item.desc.toLowerCase().includes(filter.toLocaleLowerCase())
        );
  return (
    <div
      className="galerie-container"
      style={{ padding: "40px 20px", backgroundColor: "#fff" }}
    >
      <h2 style={styles.mainTitle}>Nos Article</h2>

      <div style={styles.filterBar}>
        {["tous", "interrupteurs", "appareils", "allumer"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              ...styles.filterBtn,
              backgroundColor: filter === cat ? "#243955" : "transparent",
              color: filter === cat ? "white" : "#243955",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-galerie">
        {filteredItems.map((item) => (
          <div key={item.id} className="galerie-item" style={styles.card}>
            <img src={item.src} alt={item.title} style={styles.media} />

            <div className="overlay" style={styles.overlay}>
              <h4 style={{ color: "white", margin: "0 0 10px 0" }}>
                {item.title}
              </h4>
              <button
                onClick={() => ajouterAuPanier(item)}
                style={styles.addBtn}
              >
                Ajouter au Panier 🛒
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .grid-galerie {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 25px;
          max-width: 1320px;
          margin: 0 auto;
        }
        .galerie-item {
          transition: transform 0.3s ease;
        }
        .galerie-item:hover {
          transform: translateY(-5px);

        }
        .galerie-item:hover .overlay {
          opacity: 1 !important;
          visibility: visible !important;
        }
      `}</style>
    </div>
  );
};

const styles = {
  mainTitle: {
    textAlign: "center",
    color: "#4E342E",
    fontFamily: "'Playfair Display', serif",
    fontSize: "2.8rem",
    marginBottom: "10px",
    color: "#243955",
  },
  filterBar: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "10px",
    margin: "30px 0 50px 0",
  },
  filterBtn: {
    padding: "10px 25px",
    borderRadius: "30px",
    border: "2px solidrgb(48, 83, 94)",
    cursor: "pointer",
    color: "white",
    fontWeight: "600",
    textTransform: "uppercase",
    fontSize: "0.8rem",
    letterSpacing: "1px",
    transition: "0.3s",
  },
  card: {
    position: "relative",
    borderRadius: "20px",
    overflow: "hidden",
    height: "400px",
    background: "#243955",
    border: "#0b6ab8",
    color: "white",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
  },
  media: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(62, 85, 107, 0.8)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    opacity: 0,
    visibility: "hidden",
    transition: "all 0.4s ease",
    padding: "20px",
  },
  addBtn: {
    padding: "12px 20px",
    background: "white",
    border: "#0b6ab8",
    color: "#243955",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(108, 146, 163, 0.2)",
  },
};

export default Galerie;
