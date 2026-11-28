# Techfest 30 - The Signal

A scroll-driven 3D concept website for the 30th edition of Techfest, IIT Bombay. Your scroll pilots a camera along a curved path through a galaxy of Techfest zones. Each zone is a live 3D object you can hover and click.

Not an official Techfest page. Details shown are placeholders; the official site has real dates and events.

## Experience
- Hero: a rotating gold core and a giant outlined "30"
- Scroll flight: the camera rides a spline path through space
- Four interactive zones: Robotics (orbiting arms), AI (a living point cloud), Space (planet, ring, moon), Hackathon (a pulsing cube grid)
- Hover an object and it swells and reacts; click it to open an info panel
- Side rail to jump between zones, mouse parallax, and a glowing gate at the end
- Responsive, keyboard-friendly, reduced-motion support, and a message if WebGL is unavailable

## Tech
HTML, CSS and JavaScript with Three.js r128 (loaded from cdnjs). No build step.

## Run
Open `index.html` in a browser with internet access (it loads Three.js and fonts from CDNs).

## Publish on GitHub Pages
1. Upload all files to the root of a public repository.
2. Settings > Pages > Source: `main` / root > Save.
3. Your site will be live at `https://<username>.github.io/<repo>/`.

## Files
| File | Purpose |
|---|---|
| `index.html` | Page structure and text |
| `style.css` | Layout, type and responsive rules |
| `main.js` | 3D scene, scroll camera, interactions |
