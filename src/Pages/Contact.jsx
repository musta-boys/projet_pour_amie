import React from "react";

// const numero = "243890622443";
// const message = items;
// function envoiWhatsapps() {
//   const msg = encodeURIComponent(items);

//   const url = `https://wa.me/${numero}?text=${msg}`;
//   window.open(url, "blank");
// }

function envoyerEmail(items) {
  const email = "mulundabranly@gmail.com";
  const msg = items.map((item) => `${item.name}-${item.price}`).join(".\n");
  const subject = encodeURIComponent("commande de produits");
  const body = encodeURIComponent(
    `Bonjours , \n\nJe souhaite commander : \n\n${msg}\n\nMerci.`
  );
  const url = `mailto:${email}?subject=${subject}boody=${body}`;
  window.location.href = url;
}

const Contact = () => {
  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Contactez-Nous</h2>
      <div style={styles.container}>
        <div style={styles.infoCol}>
          <div style={styles.infoBlock}>
            <h4>📍 Adresse</h4>
            <p>123 Rue du lycee wima, Buakvu, RDC</p>
          </div>
          <div style={styles.infoBlock}>
            <h4>📞 Téléphone / WhatsApp</h4>
            <p>+237 671 38 59 60</p>
            <p>+237 689 93 52 07</p>
          </div>
          <div style={styles.infoBlock}>
            <h4>📧 Email</h4>
            <p>fenuiblessing2@gmail.com</p>
          </div>
        </div>

        <form style={styles.form}>
          <input type="text" placeholder="Votre Nom" style={styles.input} />
          <input type="email" placeholder="Votre Email" style={styles.input} />
          <textarea
            placeholder="Votre message..."
            style={styles.textarea}
          ></textarea>
          <button style={styles.submitBtn} onClick={() => envoyerEmail(items)}>
            Envoyer le message
          </button>
        </form>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "60px 20px",
  },
  title: {
    textAlign: "center",
    color: "#4E342E",
    marginBottom: "40px",
    fontFamily: "serif",
    color: "#243955",
  },
  container: {
    width: "1310px",

    display: "flex",
    flexWrap: "wrap",
    margin: "0 auto",
    gap: "30px",
  },
  infoCol: {
    flex: "1 1 300px",
    background: "#243955",
    border: "#0b6ab8",
    color: "white",
    padding: "30px",
    borderRadius: "15px",
  },
  infoBlock: { marginBottom: "20px" },
  form: {
    flex: "2 1 400px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  textarea: {
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minHeight: "150px",
    outline: "none",
  },
  submitBtn: {
    padding: "15px",
    background: "#243955",
    border: "#0b6ab8",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default Contact;
