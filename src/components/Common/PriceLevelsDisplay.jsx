/**
 * src/components/Common/PriceLevelsDisplay.jsx
 * Muestra las listas de precios activas "Al detal" y "Por mayor" del ERP
 * del ERP (excluyendo VIP y precios <= 0).
 * Nombres alineados a la izquierda, precios a la derecha en #f91477.
 */

import React from "react";
import { formatCurrency } from "@/utils/formatters";

const PRICE_COLOR = "#f91477";

const SIZE_STYLES = {
  card: {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "0.15rem",
      marginTop: "0.2rem",
      width: "100%",
    },
    row: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: "0.35rem",
      lineHeight: 1.25,
      width: "100%",
    },
    soloRow: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "center",
      width: "100%",
    },
    label: {
      fontSize: "0.78rem",
      fontWeight: 600,
      color: "#475569",
      textAlign: "left",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    value: {
      fontSize: "0.92rem",
      fontWeight: 700,
      color: PRICE_COLOR,
      textAlign: "right",
      whiteSpace: "nowrap",
    },
  },
  modal: {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "0.25rem",
      width: "100%",
      maxWidth: "240px",
      margin: "0 auto 0.75rem",
    },
    row: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: "0.5rem",
      lineHeight: 1.3,
      width: "100%",
    },
    soloRow: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "center",
      width: "100%",
    },
    label: {
      fontSize: "0.92rem",
      fontWeight: 600,
      color: "#475569",
      textAlign: "left",
    },
    value: {
      fontSize: "1.15rem",
      fontWeight: 700,
      color: PRICE_COLOR,
      textAlign: "right",
    },
  },
  detail: {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "0.3rem",
      width: "100%",
    },
    row: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: "0.75rem",
      lineHeight: 1.3,
      width: "100%",
    },
    soloRow: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "flex-start",
      width: "100%",
    },
    label: {
      fontSize: "0.95rem",
      fontWeight: 600,
      color: "#475569",
      textAlign: "left",
    },
    value: {
      fontSize: "1.2rem",
      fontWeight: 700,
      color: PRICE_COLOR,
      textAlign: "right",
    },
  },
};

function isAllowedPriceLevel(pl) {
  if (!pl || !pl.name || Number(pl.price) <= 0) return false;
  const code = String(pl.code || "").trim().toLowerCase();
  const name = String(pl.name || "").trim().toLowerCase();
  if (code.includes("vip") || name.includes("vip")) return false;
  return (
    code === "pub" ||
    code === "may" ||
    name.includes("detal") ||
    name.includes("menor") ||
    name.includes("minor") ||
    name.includes("mayor")
  );
}

export function PriceLevelsDisplay({ variant, size = "card" }) {
  const palette = SIZE_STYLES[size] || SIZE_STYLES.card;

  const levels = Array.isArray(variant?.price_levels)
    ? variant.price_levels.filter(isAllowedPriceLevel)
    : [];

  if (levels.length > 0) {
    return (
      <div style={palette.container}>
        {levels.map((pl) => (
          <div key={pl.id || pl.code || pl.name} style={palette.row}>
            <span style={palette.label}>{pl.name}:</span>
            <span style={palette.value}>{formatCurrency(Number(pl.price))}</span>
          </div>
        ))}
      </div>
    );
  }

  const singlePrice = Number(variant?.price || 0);
  if (singlePrice <= 0) return null;

  return (
    <div style={palette.container}>
      <div style={palette.soloRow}>
        <span style={palette.value}>{formatCurrency(singlePrice)}</span>
      </div>
    </div>
  );
}
