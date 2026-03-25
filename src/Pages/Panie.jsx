import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Panie() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("monPanier")) || [];
    setItems(data);
  }, []);

  const supprimerItem = (indexASupprimer) => {
    const nouveauPanier = items.filter((_, index) => index !== indexASupprimer);
    setItems(nouveauPanier);
    localStorage.setItem("monPanier", JSON.stringify(nouveauPanier));
  };

  const viderPanier = () => {
    if (window.confirm("Voulez-vous vraiment vider tout votre panier ?")) {
      setItems([]);
      localStorage.removeItem("monPanier");
    }
  };

  const numero = "243890622443";
  const message = items;
  function envoiWhatsapp() {
    const msg = encodeURIComponent(items);

    const url = `https://wa.me/${numero}?text=${msg}`;
    window.open(url, "blank");
  }

  return (
    <div className="panier-page" style={styles.container}>
      <h2 style={styles.title}>Mon Panier </h2>

      {items.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={{ fontSize: "50px", marginBottom: "20px" }}>🛒</div>
          <p style={{ fontSize: "1.2rem", color: "#888" }}>
            Votre panier est vide.
          </p>
          <Link to="/Galerie" style={styles.link}>
            Retourner voir l'article
          </Link>
        </div>
      ) : (
        <div style={styles.cartContent}>
          <button onClick={viderPanier} style={styles.clearBtn}>
            Vider le panier
          </button>

          <div style={styles.list}>
            {items.map((item, index) => (
              <div key={index} style={styles.card}>
                <img src={item.src} alt={item.title} style={styles.img} />

                <div style={styles.info}>
                  <h4 style={styles.itemTitle}>{item.title}</h4>
                  <p style={styles.itemDesc}>{item.desc}</p>
                </div>

                <button
                  onClick={() => supprimerItem(index)}
                  style={styles.deleteBtn}
                  title="Supprimer l'article"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div style={styles.footer}>
            <div style={styles.totalInfo}>
              <span>Total :</span>
              <strong>{items.length} modèle(s) sélectionné(s)</strong>
            </div>
            <button style={styles.checkoutBtn} onClick={envoiWhatsapp}>
              Commander par WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    width: "1350px",
    margin: "40px auto",
    padding: "20px",
    minHeight: "70vh",
  },
  title: {
    textAlign: "center",
    color: "#243955",
    borderBottom: "2px solid rgb(29, 100, 192)",
    paddingBottom: "15px",
    fontFamily: "serif",
  },
  emptyState: {
    textAlign: "center",
    marginTop: "80px",
    padding: "40px",
    backgroundColor: "#f9f9f9",
    borderRadius: "20px",
  },
  link: {
    display: "inline-block",
    marginTop: "20px",
    color: "#4E342E",
    fontWeight: "bold",
    textDecoration: "underline",
  },
  cartContent: {
    marginTop: "20px",
  },
  clearBtn: {
    backgroundColor: "red",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontSize: "0.9rem",
    marginBottom: "10px",
    textDecoration: "underline",
    fontWeight: "bolder",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  card: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    position: "relative",
  },
  img: {
    width: "70px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "10px",
  },
  info: {
    flex: 1,
    marginLeft: "15px",
  },
  itemTitle: {
    margin: "0 0 5px 0",
    fontSize: "1.1rem",
    color: "#243955",
  },
  itemDesc: {
    margin: 0,
    fontSize: "0.85rem",
    color: "#777",
  },
  deleteBtn: {
    backgroundColor: "#fff1f1",
    color: "#ff4d4d",
    border: "none",
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bolder",
  },
  footer: {
    marginTop: "30px",
    paddingTop: "20px",
    borderTop: "2px solid #eee",
    textAlign: "right",
    color: "#243955",
  },
  totalInfo: {
    marginBottom: "15px",
    fontSize: "1.1rem",
    display: "flex",
    justifyContent: "space-between",
    color: "#243955",
  },
  checkoutBtn: {
    padding: "15px 35px",
    backgroundColor: "#25D366",
    color: "white",
    border: "none",
    borderRadius: "50px",
    fontSize: "1.1rem",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 6px 15px rgba(37, 211, 102, 0.3)",
  },
};
