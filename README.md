# Shatter

Shatter is a neon top-down space-rock shooter built around a central gravity well. It is a static browser game with a deterministic, fixed-step simulation and a small automation API at `window.__shatter`.

## Install and run

```sh
npm ci
npm run build
npx serve dist
```

`npm run build` writes the deployable site to `dist/`. For local iteration, serve that directory with any static file server.

## Controls

Arrow keys or `WASD` fly; `Space` fires; `Esc`/`P` pauses; `M` toggles audio; backtick toggles the read-only debug overlay. Menus use Up/Down and Enter.
