# Crypto Sushi

![Landing page](https://img.shields.io/badge/Landing_page-1f6feb?style=flat-square)
![No longer maintained](https://img.shields.io/badge/No_longer_maintained-6e7781?style=flat-square)
![2021](https://img.shields.io/badge/2021-6e7781?style=flat-square)

A landing page prototype for a crypto sushi idea, built around a 3D nigiri you can spin and inspect in the browser.

> [!NOTE]
> This project is no longer maintained. It was a single-session prototype and never grew past the 3D scene. The code stays here as a record of the experiment.

## What it does

- Shows a full-screen 3D nigiri model loaded from an FBX file.
- Lets visitors rotate and zoom the model with the mouse or touch.
- Lights the scene with a city environment map used as the background.
- Shows a loader while the model downloads.

## How it was built

| Layer | Choice |
| --- | --- |
| Framework | React 17, TypeScript, Vite 2 |
| 3D | three.js 0.135 through `@react-three/fiber` and `@react-three/drei` |
| Styling | Tailwind CSS 3 |

The scene is a single react-three-fiber `Canvas` wrapped in `Suspense`. `Scene.tsx` loads `public/Nigiri.fbx` with drei's `useFBX` hook, and `OrbitControls` and the `city` environment preset come from drei. `Box.tsx` is the leftover spinning box from the react-three-fiber starter and is not used.

```
src/                    app entry and root component
src/components/threejs/ scene, loader and starter box
public/                 Nigiri.fbx model
```

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints, usually http://localhost:5173.
