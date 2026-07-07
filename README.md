# Snake Game

A simple snake game built with plain HTML, CSS, and JavaScript.

## Features

- Move with arrow keys or `W`, `A`, `S`, `D`
- Pause or resume with the space bar
- Live score and local best score
- Snake speed increases after eating food
- Responsive layout for desktop and mobile browsers

## Run Locally

Open [index.html](./index.html) in a browser.

If you prefer a local static server, you can also run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

```text
snake_game/
|- index.html
|- style.css
|- script.js
|- README.md
`- .gitignore
```

## Push To GitHub

If this local folder is not a working Git repository yet:

```powershell
git init
git branch -M main
git remote add origin https://github.com/huo273/snake_game.git
git add .
git commit -m "Add web snake game"
git push -u origin main
```

If the remote repository already has files, pull first:

```powershell
git init
git branch -M main
git remote add origin https://github.com/huo273/snake_game.git
git pull origin main --allow-unrelated-histories
git add .
git commit -m "Add web snake game"
git push -u origin main
```

## GitHub Pages

After pushing to GitHub, you can enable GitHub Pages:

1. Open the repository on GitHub.
2. Go to `Settings` -> `Pages`.
3. Choose `Deploy from a branch`.
4. Select branch `main` and folder `/ (root)`.
5. Save and wait for the site to publish.
