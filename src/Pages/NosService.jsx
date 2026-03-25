import React from "react";

const NosServices = () => {
  const services = [
    {
      title: "Produits certifiés",
      desc: "Nos produit sont certifie et confirme ainsi qu'approver par la loi ",
      icon: "🈴",
    },
    {
      title: "Prix compétitifs",
      desc: "Toujous adapte au prix du marche sans vole sans mensonge ",
      icon: "💲",
    },
    {
      title: "Disponibles en gros & détail",
      desc: "Nos article sont disponible en gros tout comme en detail juste pour votre satisfation",
      icon: "🕓",
    },
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Nos Services</h2>
      <div style={styles.grid}>
        {services.map((s, i) => (
          <div key={i} style={styles.card}>
            <div style={styles.icon}>{s.icon}</div>
            <h3 style={styles.cardTitle}>{s.title}</h3>
            <p style={styles.cardDesc}>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "60px 20px",
    backgroundColor: "#fffaf8",
    textAlign: "center",
    marginBottom: "10rem",
    marginTop: "3rem",
  },
  title: {
    color: "#243955",
    fontSize: "2.5rem",
    marginBottom: "40px",
    fontFamily: "serif",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    maxWidth: "1700px",
    margin: "0 auto",
  },
  card: {
    padding: "30px",
    backgroundColor: "#fff",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
    transition: "0.3s",
  },
  icon: { fontSize: "40px", marginBottom: "15px" },
  cardTitle: { color: "#243955", marginBottom: "10px" },
  cardDesc: { color: "#243955", lineHeight: "1.6" },
};

export default NosServices;
