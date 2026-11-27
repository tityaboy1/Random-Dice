# Random Dice

A small browser-based dice roller built with HTML, CSS, and JavaScript.

demo: https://random-dice-sigma.vercel.app/

## Features

- Choose between 1 and 6 dice.
- Generate random dice results with one click.
- Display the matching dice images.
- Responsive layout for smaller screens.
- Animated dice results.

## Run the Project

No build tools or dependencies are required.

1. Download or clone the project.
2. Open `index.html` in a web browser.
3. Choose the number of dice.
4. Click **Roll Dice**.

For the best development experience, open the folder in VS Code and use a local server extension such as Live Server.

## Project Structure

```text
.
├── index.html       # Page structure and controls
├── index.js         # Dice rolling logic
├── style.css        # Layout and visual styles
└── dice_img/        # Dice face images from 1 to 6
```

## How It Works

When the button is clicked, `rollBtn()`:

1. Reads the selected number of dice.
2. Clears the previous result.
3. Generates a random number from 1 to 6 for each die.
4. Creates an image element for each result.
5. Adds the image to the result area.

The image paths are built from the `dice_img/` folder, for example:

```text
dice_img/4.png
```

## Technologies

- HTML5
- CSS3
- JavaScript
