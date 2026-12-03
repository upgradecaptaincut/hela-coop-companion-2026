import type { CSSProperties } from "react";
import type { Role } from "../types";

interface RoleGuideProps {
  roles: Role[];
}

export default function RoleGuide({ roles }: RoleGuideProps) {
  if (roles.length === 0) {
    return (
      <p style={styles.empty}>
        No role notes loaded yet. Start the Python backend and reload the window.
      </p>
    );
  }

  return (
    <section>
      <h2 style={styles.title}>Co-op roles</h2>
      <p style={styles.intro}>
        Pick one role per player before the run and swap when the next puzzle asks
        for a different skill.
      </p>

      <div style={styles.grid}>
        {roles.map((role) => (
          <article key={role.name} style={styles.card}>
            <h3 style={styles.cardTitle}>{role.name}</h3>
            <p style={styles.description}>{role.description}</p>
            <p style={styles.bestFor}>
              <span style={styles.bestForLabel}>Best for: </span>
              {role.best_for}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

const styles = {
  title: {
    margin: 0,
    fontSize: "20px",
    color: "#f3ecff",
  },
  intro: {
    margin: "8px 0 18px",
    fontSize: "13px",
    color: "#9a8cb3",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "14px",
  },
  card: {
    border: "1px solid #332a44",
    borderRadius: "12px",
    background: "#1a1524",
    padding: "18px 20px",
  },
  cardTitle: {
    margin: 0,
    fontSize: "16px",
    color: "#e5dcf2",
  },
  description: {
    margin: "10px 0",
    fontSize: "13px",
    lineHeight: 1.55,
    color: "#c9bede",
  },
  bestFor: {
    margin: 0,
    fontSize: "12px",
    color: "#a99bbd",
  },
  bestForLabel: {
    color: "#8f82a6",
  },
  empty: {
    color: "#9a8cb3",
    fontSize: "14px",
  },
} satisfies Record<string, CSSProperties>;
