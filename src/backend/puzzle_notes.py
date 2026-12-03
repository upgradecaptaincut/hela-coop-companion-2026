"""Puzzle notes for the Hela co-op companion.

The notes are community-sourced reference text. The module is read-only: it
returns the puzzle catalog and never touches the game.
"""

from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class Puzzle:
    """One puzzle entry from the community notes."""

    id: str
    name: str
    items_needed: list[str] = field(default_factory=list)
    backpack_trick: str = ""
    solution_notes: str = ""


class PuzzleNotes:
    """Serves the puzzle catalog used by the UI."""

    def get_puzzles(self) -> list[Puzzle]:
        """Return the puzzle notes shipped with the companion."""
        return [
            Puzzle(
                id="bell-tower",
                name="Bell Tower Chimes",
                items_needed=["Brass Key", "Rope Coil"],
                backpack_trick=(
                    "Store the rope coil first: it frees a slot for the brass key "
                    "on the climb."
                ),
                solution_notes=(
                    "Ring the three bells from the lowest floor up. The order is "
                    "written on the hymn board near the door."
                ),
            ),
            Puzzle(
                id="mushroom-hollow",
                name="Mushroom Hollow",
                items_needed=["Glow Spore", "Empty Jar"],
                backpack_trick=(
                    "The jar stacks under the spore pouch, so the pack keeps one "
                    "free slot for the return trip."
                ),
                solution_notes=(
                    "Place the glow spore in the jar and set it on the stone altar. "
                    "The hidden step appears when the light reaches the carved mouse."
                ),
            ),
            Puzzle(
                id="moonlit-library",
                name="Moonlit Library",
                items_needed=["Reading Lens", "Ink Vial"],
                backpack_trick=(
                    "Keep the lens in the top pouch: the ink vial leaks when the "
                    "pack is turned upside down."
                ),
                solution_notes=(
                    "Read the three spines with the lens. The page numbers give the "
                    "shelf order: 3, 1, 4."
                ),
            ),
            Puzzle(
                id="clockwork-cellar",
                name="Clockwork Cellar",
                items_needed=["Cog Wheel", "Oil Can"],
                backpack_trick=(
                    "Oil the cog before the pack check: a dry cog counts as two items."
                ),
                solution_notes=(
                    "Set the cog on the third axle and turn the crank twice. The door "
                    "opens when the small hand points at the mouse."
                ),
            ),
            Puzzle(
                id="hedge-maze",
                name="Hedge Maze",
                items_needed=["Map Fragment", "Chalk"],
                backpack_trick=(
                    "Chalk the turns on the wall, not on the map, so the fragment "
                    "stays clean for the next run."
                ),
                solution_notes=(
                    "Follow the left wall from the entrance. At the third fork, take "
                    "the right path and look for the statue."
                ),
            ),
            Puzzle(
                id="lantern-pond",
                name="Lantern Pond",
                items_needed=["Lantern", "Flint"],
                backpack_trick=(
                    "The lantern hangs outside the pack; the flint stays in the belt "
                    "pouch."
                ),
                solution_notes=(
                    "Light the lantern and float it on the pond. The reflection marks "
                    "the stone that opens the drain gate."
                ),
            ),
            # TODO: add the late-game puzzle notes from new community reports.
        ]
