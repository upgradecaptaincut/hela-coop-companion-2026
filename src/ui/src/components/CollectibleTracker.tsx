import type { CSSProperties } from "react";
import type { Collectible } from "../types";

interface CollectibleTrackerProps {
  items: Collectible[];
  onToggle: (id: string) => void;
}

export default function CollectibleTracker({ items, onToggle }: CollectibleTrackerProps) {
  const found = items.filter((item) => item.found).length;
  const percent = items.length === 0 ? 0 : Math.round((found / items.length) * 100);

  return (
    <section>
      <header style={styles.header}>
        <h2 style={styles.title}>Collectible tracker</h2>
        <span style={styles.count}>
          {found} / {items.length} found
        </span>
      </header>

      <div style={styles.track}>
        <div style={{ ...styles.fill, width: `${percent}%` }} />
      </div>

      {items.length === 0 ? (
        <p style={styles.empty}>
          No collectibles loaded yet. Start the Python backend and reload the window.
        </p>
      ) : (
        <ul style={styles.list}>
          {items.map((item) => (
            <li key={item.id} style={styles.row}>
              <label style={styles.checkRow}>
                <input
                  type="checkbox"
                  checked={item.found}
                  onChange={() => onToggle(item.id)}
                  style={styles.checkbox}
                />
                <span style={item.found ? styles.foundName : styles.name}>{item.name}</span>
              </label>
              <span style={styles.area}>{item.area}</span>
              <span style={styles.hint}>{item.hint}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const styles = {
  header: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: "12px",
  },
  title: {
    margin: 0,
    fontSize: "20px",
    color: "#f3ecff",
  },
  count: {
    fontSize: "13px",
    color: "#9a8cb3",
  },
  track: {
    margin: "12px 0 18px",
    height: "8px",
    borderRadius: "999px",
    background: "#241d31",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #7c5fd3, #c39bff)",
    transition: "width 180ms ease",
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "260px 180px 1fr",
    alignItems: "center",
    gap: "12px",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #332a44",
    background: "#1a1524",
    fontSize: "13px",
  },
  checkRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  },
  checkbox: {
    width: "16px",
    height: "16px",
    accentColor: "#9b7cf0",
  },
  name: {
    color: "#e5dcf2",
    fontWeight: 600,
  },
  foundName: {
    color: "#8f82a6",
    fontWeight: 600,
    textDecoration: "line-through",
  },
  area: {
    color: "#a99bbd",
  },
  hint: {
    color: "#8f82a6",
  },
  empty: {
    color: "#9a8cb3",
    fontSize: "14px",
  },
} satisfies Record<string, CSSProperties>;
