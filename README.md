<p align="center">
  <img src="assets/project-house-research-hero.webp" alt="Yoga Flow Builder" width="100%" />
</p>

# Yoga Flow Builder

A mobile-friendly yoga sequence builder for browsing postures, assembling reusable routines, starting from templates, and practicing a selected flow in timer mode.

## Features

- Browse a posture library and add poses to the current routine
- Build and reorder multi-pose yoga sequences
- Track pose duration, order, notes, difficulty, and routine metadata
- Save and reload routines through the routine manager
- Start from reusable routine templates
- Run a selected routine in a dedicated timer/practice mode
- Responsive UI designed around library and routine views

## Tech stack

- Next.js 16
- React 19 + TypeScript
- Tailwind CSS 4
- `dnd-kit` for sortable interactions
- `html2canvas` and `jsPDF` for export-oriented rendering support
- Lucide icons

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production checks:

```bash
npm run lint
npm run build
npm start
```

## Structure

The main application shell lives in `src/app/page.tsx`. Core UI is split into components for the posture library, routine builder, routine manager, template selector, and timer mode. Posture and routine types/data live under `src/data/`.

## Status

The core posture-selection and routine-building workflow is implemented, including templates, saved routines, and timer mode.
