# Developer Notes

## Scope

Hela: of Mice & Magic — Co-op Companion is a read-only desktop companion. It has
three areas:

- a puzzle guide with the items needed, the backpack trick and the solution notes,
- a collectible tracker with a local progress file,
- a co-op role reference for a two to four player squad.

The companion never reads game memory, never injects into the game process and
never connects to a game service. The only state that changes is the collectible
progress file in the user profile.

## Architecture

The project has two parts:

- `src/backend/` — Python 3.12 package. It serves the puzzle notes, the
  collectible catalog and the role guide over a small JSON API on
  `http://127.0.0.1:8765`. It also has a `--list` mode for a quick data check.
- `src/ui/` — TypeScript and React interface, wrapped in Electron for the
  desktop build. The window loads the data from the local API.

The backend uses the Python standard library only. `requirements.txt` lists no
runtime packages.

## Running the project

1. Start the API from the repository root:

   ```
   python src/backend/main.py
   ```

2. Install the UI packages and start the dev server:

   ```
   cd src/ui
   npm install
   npm run dev
   ```

3. Open the desktop window with `npm start` in a second terminal, or point
   `VITE_DEV_SERVER_URL` at the dev server before `npm start`.

A packaged run loads `dist/index.html` after `npm run build`.

## Data model

`PuzzleNotes.get_puzzles()` returns `Puzzle` records with `id`, `name`,
`items_needed`, `backpack_trick` and `solution_notes`.

`CollectibleTracker.get_collectibles()` returns the catalog with the found flag
applied. `toggle_found(id)` flips one flag and writes the progress file. The
default file is `~/.hela-companion/collectibles.json`; the `HELA_COMPANION_DATA`
environment variable moves the folder.

`CoopRoles.get_roles()` returns `Role` records with `name`, `description` and
`best_for`.

## Updating the data

- Puzzle notes live in `src/backend/puzzle_notes.py`. Add one `Puzzle` entry per
  puzzle and keep the ids stable, because the UI uses the id as the key.
- Collectibles live in `src/backend/collectible_tracker.py`. Add one entry per
  item and keep the id stable so the saved progress stays valid.
- Roles live in `src/backend/coop_roles.py`. Keep the role names short.
- After a data change, run `python src/backend/main.py --list` and check the
  counters, then add a line to `CHANGELOG.md`.

## Limitations

- All data is community-sourced. A puzzle note can be incomplete, and a route
  that worked for one squad can fail for another.
- The game can change with a patch. A puzzle step or a collectible location can
  move, so treat the notes as a reference, not as a fixed route.
- The tracker stores progress only. It does not sync between machines and it
  does not read the save file of the game.
- The role guide assumes a small squad. A solo player covers several roles.

## Data policy

The repository ships no API keys, no account names and no personal data. The
progress file stays on the local machine. Nothing is uploaded anywhere.
