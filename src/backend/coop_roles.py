"""Co-op role guide for the Hela companion."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Role:
    """One role in a two to four player squad."""

    name: str
    description: str
    best_for: str


class CoopRoles:
    """Serves the role guide used by the UI."""

    def get_roles(self) -> list[Role]:
        """Return the roles shipped with the companion."""
        return [
            Role(
                name="Scout",
                description=(
                    "Runs ahead of the squad, checks the next room and marks the "
                    "route back to the entrance."
                ),
                best_for="First runs and the Hedge Maze.",
            ),
            Role(
                name="Carrier",
                description=(
                    "Carries the shared kit and the puzzle items, and keeps the "
                    "backpack slots in a known order."
                ),
                best_for="Long routes with heavy puzzle items.",
            ),
            Role(
                name="Tinkerer",
                description=(
                    "Handles the clockwork, the lens and the small mechanisms that "
                    "need a steady hand."
                ),
                best_for="Clockwork Cellar and Moonlit Library.",
            ),
            Role(
                name="Lantern Keeper",
                description=(
                    "Keeps the light, watches the rear and calls the retreat when "
                    "the squad is split."
                ),
                best_for="Night areas and Lantern Pond.",
            ),
            # TODO: add the role notes from new community guides.
        ]
