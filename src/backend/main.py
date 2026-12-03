"""Local API and command line entry point for the Hela co-op companion.

The backend is read-only with respect to the game: it serves the puzzle notes,
the collectible catalog and the co-op role guide from local data, and it stores
the collectible progress in a small JSON file in the user profile.

Run the API:
    python src/backend/main.py

Print a data summary:
    python src/backend/main.py --list
"""

from __future__ import annotations

import argparse
import json
from dataclasses import asdict
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any
from urllib.parse import urlparse

try:
    from .collectible_tracker import CollectibleTracker
    from .coop_roles import CoopRoles
    from .puzzle_notes import PuzzleNotes
except ImportError:
    # Running as a script: python src/backend/main.py
    from collectible_tracker import CollectibleTracker
    from coop_roles import CoopRoles
    from puzzle_notes import PuzzleNotes

HOST = "127.0.0.1"
DEFAULT_PORT = 8765


class CompanionHandler(BaseHTTPRequestHandler):
    """Small JSON API for the React UI."""

    server_version = "HelaCompanion/1.0"

    def do_OPTIONS(self) -> None:
        self._send_empty(204)

    def do_GET(self) -> None:
        path = urlparse(self.path).path

        if path == "/api/health":
            self._send_json({"status": "ok", "version": "1.0.0"})
            return

        if path == "/api/puzzles":
            puzzles = self.server.puzzles.get_puzzles()
            self._send_json([asdict(item) for item in puzzles])
            return

        if path == "/api/collectibles":
            items = self.server.tracker.get_collectibles()
            self._send_json([asdict(item) for item in items])
            return

        if path == "/api/roles":
            roles = self.server.roles.get_roles()
            self._send_json([asdict(item) for item in roles])
            return

        self._send_json({"error": "not found"}, 404)

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        parts = [part for part in path.split("/") if part]

        is_toggle = (
            len(parts) == 4
            and parts[0] == "api"
            and parts[1] == "collectibles"
            and parts[3] == "toggle"
        )

        if is_toggle:
            updated = self.server.tracker.toggle_found(parts[2])

            if updated is None:
                self._send_json({"error": "unknown collectible"}, 404)
                return

            self._send_json(asdict(updated))
            return

        self._send_json({"error": "not found"}, 404)

    def log_message(self, format: str, *args: Any) -> None:
        print("[api] " + (format % args))

    def _send_json(self, payload: Any, status: int = 200) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")

        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(body)

    def _send_empty(self, status: int) -> None:
        self.send_response(status)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()


def run_server(port: int) -> None:
    """Start the local API on the loopback interface."""
    puzzles = PuzzleNotes()
    tracker = CollectibleTracker()
    roles = CoopRoles()

    server = ThreadingHTTPServer((HOST, port), CompanionHandler)
    server.puzzles = puzzles
    server.tracker = tracker
    server.roles = roles

    print("Hela companion API listening on http://" + HOST + ":" + str(port))
    print("Collectible progress file: " + str(tracker.storage_path))

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("Stopping the companion API.")
    finally:
        server.server_close()


def run_list() -> None:
    """Print the data summary for a quick check from the terminal."""
    puzzles = PuzzleNotes().get_puzzles()
    tracker = CollectibleTracker()
    collectibles = tracker.get_collectibles()
    roles = CoopRoles().get_roles()
    progress = tracker.get_progress()

    print("Hela co-op companion data")
    print("  Puzzles      : " + str(len(puzzles)))
    print(
        "  Collectibles : "
        + str(len(collectibles))
        + " ("
        + str(progress["found"])
        + " found)"
    )
    print("  Roles        : " + str(len(roles)))
    print("")
    print("Puzzle ids:")

    for puzzle in puzzles:
        print("  - " + puzzle.id + ": " + puzzle.name)


def main() -> None:
    parser = argparse.ArgumentParser(
        prog="hela-companion",
        description="Local API and CLI for the Hela co-op companion.",
    )
    parser.add_argument(
        "--list",
        action="store_true",
        help="print the data summary and exit",
    )
    parser.add_argument(
        "--port",
        type=int,
        default=DEFAULT_PORT,
        help="port for the local API (default: 8765)",
    )

    args = parser.parse_args()

    if args.list:
        run_list()
        return

    run_server(args.port)


if __name__ == "__main__":
    main()
