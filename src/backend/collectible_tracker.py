"""Collectible catalog and progress storage for the Hela co-op companion.

Progress is stored in a small JSON file in the user profile. The module never
reads the game process: the catalog is local data and the found flags are the
only state that changes.
"""

from __future__ import annotations

import json
import os
from dataclasses import dataclass
from pathlib import Path


@dataclass
class Collectible:
    """One collectible entry with its current progress flag."""

    id: str
    name: str
    area: str
    hint: str
    found: bool = False


class CollectibleTracker:
    """Keeps the collectible catalog and the found flags in sync."""

    def __init__(self, storage_path: Path | None = None) -> None:
        if storage_path is None:
            data_dir = Path(
                os.environ.get(
                    "HELA_COMPANION_DATA",
                    str(Path.home() / ".hela-companion"),
                )
            )
            storage_path = data_dir / "collectibles.json"

        self.storage_path = Path(storage_path)
        self._catalog = self._build_catalog()
        self._found: set[str] = set()
        self._load()

    def get_collectibles(self) -> list[Collectible]:
        """Return the catalog with the found flag applied to every entry."""
        return [
            Collectible(
                id=item.id,
                name=item.name,
                area=item.area,
                hint=item.hint,
                found=item.id in self._found,
            )
            for item in self._catalog
        ]

    def toggle_found(self, collectible_id: str) -> Collectible | None:
        """Flip the found flag for one id and save the file.

        Returns the updated entry, or None when the id is unknown.
        """
        known = {item.id for item in self._catalog}

        if collectible_id not in known:
            return None

        if collectible_id in self._found:
            self._found.discard(collectible_id)
        else:
            self._found.add(collectible_id)

        self._save()

        for item in self.get_collectibles():
            if item.id == collectible_id:
                return item

        return None

    def get_progress(self) -> dict[str, int]:
        """Return the found and total counters for the progress bar."""
        return {"found": len(self._found), "total": len(self._catalog)}

    def _build_catalog(self) -> list[Collectible]:
        """Build the catalog shipped with the companion."""
        return [
            Collectible(
                id="silver-acorn",
                name="Silver Acorn",
                area="Mushroom Hollow",
                hint="Behind the fallen log near the second bridge.",
            ),
            Collectible(
                id="tarnished-locket",
                name="Tarnished Locket",
                area="Moonlit Library",
                hint="Inside the reading desk on the upper floor.",
            ),
            Collectible(
                id="moon-moth",
                name="Moon Moth",
                area="Lantern Pond",
                hint="On the reeds at the north bank after dusk.",
            ),
            Collectible(
                id="brass-bell",
                name="Brass Bell",
                area="Bell Tower",
                hint="Under the lowest bell, behind the rope coil.",
            ),
            Collectible(
                id="hedge-key",
                name="Hedge Key",
                area="Hedge Maze",
                hint="At the statue in the center of the maze.",
            ),
            Collectible(
                id="lantern-shard",
                name="Lantern Shard",
                area="Lantern Pond",
                hint="On the drain gate after the pond puzzle is solved.",
            ),
            Collectible(
                id="cog-token",
                name="Cog Token",
                area="Clockwork Cellar",
                hint="In the third axle slot after the crank is turned.",
            ),
            # TODO: add the collectibles from the later chapters.
        ]

    def _load(self) -> None:
        """Load the found ids. A missing or broken file leaves the set empty."""
        try:
            if not self.storage_path.exists():
                return

            raw = self.storage_path.read_text(encoding="utf-8")
            data = json.loads(raw)
            found = data.get("found", [])

            if isinstance(found, list):
                self._found = {str(item) for item in found}
        except (OSError, ValueError):
            self._found = set()

    def _save(self) -> None:
        """Write the found ids. A write error keeps the in-memory state."""
        try:
            self.storage_path.parent.mkdir(parents=True, exist_ok=True)
            payload = {"found": sorted(self._found)}
            self.storage_path.write_text(
                json.dumps(payload, indent=2),
                encoding="utf-8",
            )
        except OSError:
            pass
