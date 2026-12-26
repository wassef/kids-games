# Kids games

Small browser games for kids. Each game has its own folder and runs in the browser, there is nothing to install.

| Game | Language | Link |
|---|---|---|
| [Le parcours impossible](parcours-impossible/) | French | [Play](https://wassef.github.io/kids-games/parcours-impossible/) |
| [Mission Cosmos](mission-cosmos/) | French | [Play](https://wassef.github.io/kids-games/mission-cosmos/) |
| [Les ninjas du cosmos 3D](ninjas-du-cosmos-3d/) | French | [Play](https://wassef.github.io/kids-games/ninjas-du-cosmos-3d/) |
| [Impossible Lave](impossible-lave/) | French | [Play](https://wassef.github.io/kids-games/impossible-lave/) |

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

## Les ninjas du cosmos 3D

A 3D adventure for tablet, phone and computer. The chief alien has stolen a country, and the player beats four bosses to free its people. Each of the four planets has five stages: run, fly, ride a roller coaster, escape a giant monster, then fight the boss. Quiz questions open the doors between some stages. There are six characters and four levels of difficulty, and the "Grand mélange" button mixes all the planets.

On a phone or a tablet, slide a finger to move and use the buttons on the screen. On a computer:

| Key | Action |
|---|---|
| Left and right arrows | Move |
| Up and down arrows | Fly up and down |
| Space or Up arrow | Jump, press twice to jump higher |
| X, F or Shift | Shoot, hold to keep shooting |
| Escape | Pause |

The progress is saved in the browser, so each device has its own. The game needs a browser with WebGL.

## Impossible Lave

A running game in 3D, for tablet, phone and computer. A small ninja with a laser runs away from a hungry T-Rex, a witch and a giant alien, on an island full of volcanoes and then in space. There are 7 stages, and the last one is a big fight. Hold a phone or a tablet sideways.

On a phone or a tablet, the buttons are on the screen. On a computer:

| Key | Action |
|---|---|
| Left and right arrows, or A and D | Move |
| Up arrow, W or Space | Jump, twice to go higher. In space, hold to fly |
| X, F or Enter | Shoot |
| P or Escape | Pause |

The menu has three difficulty levels, and a 2D picture for devices where the 3D is slow. The best score is saved in the browser.

## Run it on your computer

Open the `index.html` of a game in a browser. The games are plain HTML and JavaScript, without a build step.

## Licences

In Le parcours impossible, the map, the flags and the list of countries come from open data. The sources and their licences are in [`LICENCES.md`](parcours-impossible/LICENCES.md).

Les ninjas du cosmos 3D uses three.js, under the MIT licence. See [`LICENCES.md`](ninjas-du-cosmos-3d/LICENCES.md).
