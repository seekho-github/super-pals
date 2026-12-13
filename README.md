# Super Pals Sky Town

A picture-only side-scrolling game for pre-schoolers. Three original hero pals walk, jump and fly across a sunny town, collect stars, free pets from crates and reach the rocket.

- **Web Buddy** (teal): swings on the pink balloons to cross big gaps
- **Big Bop** (orange): smashes crates to free the pets
- **Jet Pal** (silver): hold the jet button to fly, then glide down slowly

Falling into a gap just bubbles you back to safe ground, so there is no losing. A bobbing bubble above each obstacle shows which pal it needs.

## Controls

Touch: big on-screen buttons (move, jump, power, and three pal buttons at the top). Best played with the phone held sideways.

Keyboard: arrows or WASD to move, Space to jump, X or Shift for the power, 1 / 2 / 3 to switch pal.

## Run it locally

Open `index.html` in a browser. No build step, no dependencies.

## Put it online with GitHub Pages

1. Create a new repository on GitHub (for example `super-pals-sky-town`).
2. Upload all the files in this folder (`index.html`, `game.js`, `README.md`, `.nojekyll`) to the **root** of the repository and commit.
3. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose branch **main** and folder **/ (root)**, then **Save**.
4. After a minute or two the game is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Files

- `index.html`: page and canvas
- `game.js`: the whole game (level data, characters, physics, drawing, sound)
- `.nojekyll`: tells GitHub Pages to serve the files as they are
