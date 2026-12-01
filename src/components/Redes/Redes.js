import React from "react";
import styles from "./Redes.module.scss";
import { IoLogoWhatsapp } from "react-icons/io";
import { BsShop } from "react-icons/bs";

export function Redes() {
  return (
    <div className={styles.space}>
      <div className={styles.phone} style={{ flexWrap: "wrap", gap: "0.75rem" }}>
        <p style={{ margin: 0, display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
          <BsShop color="#63f945" size="22" /> Carrera 10 No. 15-37
        </p>
        <p style={{ margin: 0, display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
          <IoLogoWhatsapp color="#25D366" size="22" /> 310 840 5860
        </p>
      </div>
    </div>
  );
}
