# Kids games

Small browser games for kids. Each game has its own folder and runs in the browser, there is nothing to install.

| Game | Language | Link |
|---|---|---|
| [Le parcours impossible](parcours-impossible/) | French | [Play](https://wassef.github.io/kids-games/parcours-impossible/) |
| [Mission Cosmos](mission-cosmos/) | French | [Play](https://wassef.github.io/kids-games/mission-cosmos/) |

## Le parcours impossible

A platform game seen from the side, for phone, tablet and computer. There are 12 levels to finish, and the last one hides a treasure. The treasure opens a world tour: 197 countries, with a different villain to capture in each one.

On a phone or a tablet, the buttons are on the screen. On a computer:

| Key | Action |
|---|---|
| Left and right arrows | Move |
| Up arrow or Space | Jump, hold to fly once you have the treasure |
| X, F or Shift | Shoot |
| P or Escape | Pause |

The progress is saved in the browser, so each device has its own.

## Mission Cosmos

A quiz game for phone, tablet and computer. You dress your astronaut, then fly from the Moon to Mars, Jupiter and Saturn by answering questions against the clock, and fight the boss Glouton in the black hole.

- 8 themes, or all of them mixed: space, animals, world, sport, science, history, games and heroes, mental maths.
- 284 questions, plus sums made up for each game. Questions you have not seen yet come first.
- 3 lives per mission. Each finished mission gives points and 1 to 3 stars, and unlocks the next one.

The scores and the questions already seen are saved in the browser, so each device has its own.

To add a question, edit `mission-cosmos/index.html` and add a line to the `Q` list: `['question', 'right answer', 'wrong', 'wrong', 'wrong', 'explanation']`.

## Run it on your computer

Open the `index.html` of a game in a browser. The games are plain HTML and JavaScript, without a build step.

## Licences

In Le parcours impossible, the map, the flags and the list of countries come from open data. The sources and their licences are in [`LICENCES.md`](parcours-impossible/LICENCES.md).
