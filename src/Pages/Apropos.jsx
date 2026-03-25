import React from "react";
import Maison from "../assets/IMG-20260224-WA0020.jpg";
const Apropos = () => {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.imageCol}>
          <img src={Maison} alt="Atelier de couture" style={styles.img} />
        </div>
        <div style={styles.textCol}>
          <h2 style={styles.title}>À Propos de Blessed Electro Distribution</h2>
          <p style={styles.text}>
            Depuis sa création, <strong>Blessed Electro Distribution</strong>{" "}
            Vente de matériel d'électricité.
          </p>
          <p style={styles.text}>
            Nous Ventons plusieurs element notament nous pouvoons ici: <br />
            <strong>
              Cable électriques <br />
              Disjoncteurs <br />
              Prises & interrupteurs <br />
              Tableaux électriques <br />
              Lampes & luminaires <br />
              Gaines & accessoires <br />
              Matériel industriel ..... <br />
            </strong>
            et tant autre accessoire pour permetre a nos clients des toujours
            avoirs des bons materiels pour une statusation total
          </p>
          <button style={styles.btn}>Découvrir notre histoire</button>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "80px 20px",
    backgroundColor: "#fff",
  },
  container: {
    display: "flex",
    flexWrap: "wrap",
    maxWidth: "2700px",
    margin: "0 auto",
    alignItems: "center",
    gap: "40px",
  },
  imageCol: { flex: "1 1 400px" },
  img: {
    width: "100%",
    borderRadius: "20px",
    boxShadow: "20px 20px 0px rgb(46, 80, 112)",
  },
  textCol: { flex: "1 1 400px" },
  title: {
    color: "#243955",
    fontSize: "2.5rem",
    marginBottom: "20px",
    fontFamily: "serif",
  },
  text: {
    color: "#243955",
    lineHeight: "1.8",
    fontSize: "1.1rem",
    marginBottom: "15px",
  },
  btn: {
    padding: "12px 25px",
    backgroundColor: "#243955",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontWeight: "900",
    cursor: "pointer",
  },
};

export default Apropos;
