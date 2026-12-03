import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import type { Puzzle } from "../types";

interface PuzzleListProps {
  puzzles: Puzzle[];
}

export default function PuzzleList({ puzzles }: PuzzleListProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = useMemo(
    () => puzzles.find((item) => item.id === selectedId) ?? puzzles[0],
    [puzzles, selectedId],
  );

  if (puzzles.length === 0) {
    return (
      <p style={styles.empty}>
        No puzzle notes loaded yet. Start the Python backend and reload the window.
      </p>
    );
  }

  return (
    <div style={styles.layout}>
      <ul style={styles.list}>
        {puzzles.map((puzzle) => {
          const active = selected?.id === puzzle.id;

          return (
            <li key={puzzle.id}>
              <button
                type="button"
                onClick={() => setSelectedId(puzzle.id)}
                style={active ? styles.rowActive : styles.row}
              >
                <span style={styles.name}>{puzzle.name}</span>
                <span style={styles.meta}>{puzzle.items_needed.length} items</span>
              </button>
            </li>
          );
        })}
      </ul>

      {selected && (
        <section style={styles.detail}>
          <h2 style={styles.detailTitle}>{selected.name}</h2>

          <h3 style={styles.label}>Items needed</h3>
          <div style={styles.chips}>
            {selected.items_needed.map((item) => (
              <span key={item} style={styles.chip}>
                {item}
              </span>
            ))}
          </div>

          <h3 style={styles.label}>Backpack trick</h3>
          <p style={styles.text}>{selected.backpack_trick}</p>

          <h3 style={styles.label}>Solution notes</h3>
          <p style={styles.text}>{selected.solution_notes}</p>
        </section>
      )}
    </div>
  );
}

const styles = {
  layout: {
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    gap: "20px",
    alignItems: "start",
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
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #332a44",
    background: "#1a1524",
    color: "#d9cfe8",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "14px",
  },
  rowActive: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #8a76b8",
    background: "#2a2138",
    color: "#f3ecff",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "14px",
  },
  name: {
    fontWeight: 600,
  },
  meta: {
    fontSize: "11px",
    color: "#9a8cb3",
    whiteSpace: "nowrap",
  },
  detail: {
    border: "1px solid #332a44",
    borderRadius: "12px",
    background: "#1a1524",
    padding: "20px 22px",
  },
  detailTitle: {
    margin: 0,
    fontSize: "20px",
    color: "#f3ecff",
  },
  label: {
    margin: "18px 0 8px",
    fontSize: "12px",
    letterSpacing: "0.8px",
    textTransform: "uppercase",
    color: "#9a8cb3",
  },
  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },
  chip: {
    padding: "4px 10px",
    borderRadius: "999px",
    border: "1px solid #4b3f63",
    color: "#d9cfe8",
    fontSize: "12px",
  },
  text: {
    margin: 0,
    fontSize: "14px",
    lineHeight: 1.55,
    color: "#c9bede",
  },
  empty: {
    color: "#9a8cb3",
    fontSize: "14px",
  },
} satisfies Record<string, CSSProperties>;
