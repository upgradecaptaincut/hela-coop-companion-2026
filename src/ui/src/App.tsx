import { useCallback, useEffect, useState } from "react";
import type { CSSProperties } from "react";
import CollectibleTracker from "./components/CollectibleTracker";
import PuzzleList from "./components/PuzzleList";
import RoleGuide from "./components/RoleGuide";
import type { Collectible, Puzzle, Role } from "./types";

const API_BASE = "http://127.0.0.1:8765";

type TabId = "puzzles" | "collectibles" | "roles";

const TABS: ReadonlyArray<{ id: TabId; label: string }> = [
  { id: "puzzles", label: "Puzzles" },
  { id: "collectibles", label: "Collectibles" },
  { id: "roles", label: "Roles" },
];

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export default function App() {
  const [tab, setTab] = useState<TabId>("puzzles");
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [collectibles, setCollectibles] = useState<Collectible[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [status, setStatus] = useState("Connecting to the local companion API...");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [puzzleData, collectibleData, roleData] = await Promise.all([
          fetchJson<Puzzle[]>(`${API_BASE}/api/puzzles`),
          fetchJson<Collectible[]>(`${API_BASE}/api/collectibles`),
          fetchJson<Role[]>(`${API_BASE}/api/roles`),
        ]);

        if (!active) {
          return;
        }

        setPuzzles(puzzleData);
        setCollectibles(collectibleData);
        setRoles(roleData);
        setStatus("Connected to the local companion API.");
      } catch {
        if (active) {
          setStatus("API offline. Start the backend with: python src/backend/main.py");
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  const toggleCollectible = useCallback(async (id: string) => {
    try {
      const updated = await fetchJson<Collectible>(
        `${API_BASE}/api/collectibles/${id}/toggle`,
        { method: "POST" },
      );

      setCollectibles((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );
      setStatus("Progress saved.");
    } catch {
      setStatus("Could not save the change. Check that the backend is running.");
    }
  }, []);

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Hela: of Mice &amp; Magic</h1>
          <p style={styles.subtitle}>
            Co-op companion · puzzle notes, collectible tracker, role guide
          </p>
        </div>
        <span style={styles.badge}>Read-only</span>
      </header>

      <nav style={styles.tabs}>
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            style={tab === item.id ? styles.tabActive : styles.tab}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <p style={styles.status}>{status}</p>

      <main style={styles.content}>
        {tab === "puzzles" && <PuzzleList puzzles={puzzles} />}
        {tab === "collectibles" && (
          <CollectibleTracker items={collectibles} onToggle={toggleCollectible} />
        )}
        {tab === "roles" && <RoleGuide roles={roles} />}
      </main>

      <footer style={styles.footer}>
        Community-sourced reference · not an official tool
      </footer>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100%",
    padding: "28px 32px",
    boxSizing: "border-box",
    gap: "14px",
  },
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "16px",
  },
  title: {
    margin: 0,
    fontSize: "26px",
    letterSpacing: "0.4px",
    color: "#f3ecff",
  },
  subtitle: {
    margin: "6px 0 0",
    fontSize: "13px",
    color: "#a99bbd",
  },
  badge: {
    padding: "4px 10px",
    borderRadius: "999px",
    border: "1px solid #4b3f63",
    color: "#c9b8e6",
    fontSize: "12px",
    whiteSpace: "nowrap",
  },
  tabs: {
    display: "flex",
    gap: "8px",
    boxShadow: "inset 0 -1px 0 #332a44",
    padding: "0 0 10px 0",
  },
  tab: {
    padding: "8px 18px",
    borderRadius: "8px",
    border: "1px solid transparent",
    background: "transparent",
    color: "#a99bbd",
    fontSize: "14px",
    cursor: "pointer",
  },
  tabActive: {
    padding: "8px 18px",
    borderRadius: "8px",
    border: "1px solid #6b5a91",
    background: "#2a2138",
    color: "#f3ecff",
    fontSize: "14px",
    cursor: "pointer",
  },
  status: {
    margin: 0,
    fontSize: "12px",
    color: "#8f82a6",
  },
  content: {
    flex: 1,
    minHeight: 0,
  },
  footer: {
    fontSize: "11px",
    color: "#6f6486",
  },
} satisfies Record<string, CSSProperties>;
