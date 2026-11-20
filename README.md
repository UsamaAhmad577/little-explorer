# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# little-explorer 🐣🌌

An interactive 3D learning adventure where curiosity comes alive! Children don't just read about the world — they hatch eggs and meet animals in **Animal World**, journey through the stars in **Space Explorer**, and dive into the wonders of the deep blue in **Ocean Explorer**. Every tap unlocks a new discovery!

## Who it's for
- **Age:** 5-8 years
- **Language:** English first, Urdu narration planned
- **Devices:** phones and tablets first, including low-end Android

## Problem
Children usually learn science by reading or listening, which is hard for young kids to picture. little-explorer lets them see, touch and play with things instead, following one loop in every lesson: **See → Touch → Play → Check**.

## Modules
- **Animal World**: A child explores 3D animals, rotates a hen, compares different breeds and egg types, and watches an egg hatch to discover the life cycle.
**Space Explorer**: A child flies through a 3D galaxy, explores planets, discovers their unique features, and learns how the solar system is arranged.
**Ocean Explorer**: A child dives into a 3D underwater world, explores marine animals, discovers ocean habitats, and learns fascinating facts about life beneath the sea.

## Learning goals
### Animal World — Hen & Egg
1. Understand the life cycle: egg → chick → hen.
2. Discover how hens differ in color, size, and breed.
3. Explore how eggs come in different colors.
### Space Explorer
1. Discover that planets orbit the Sun.
2. Compare planets by their size, color, and appearance.
3. Understand that our solar system is part of the Milky Way galaxy.
### Ocean Explorer
1. Discover different marine animals and their characteristics.
2. Explore ocean habitats, from shallow waters to the deep sea.
3. Understand how sea creatures live and interact with their environment.

## MVP definition
Three working modules, each featuring one interactive 3D scene, one mini-game, a short quiz, and voice narration. The app will be deployed at a public link and run smoothly on an affordable Android phone.

## Tech stack
Frontend: React + Vite
3D graphics: Three.js (React Three Fiber + Drei)
Audio: Howler.js
Deployment: Vercel or Cloudflare Pages

## Not now
- Login and accounts
- Payments
- AI chat character
- AR mode
- Parent/teacher dashboard

## Status
🚧 Week 1: planning and setup