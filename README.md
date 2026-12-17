# ROYS Air Conditioning & Heating — Website Concept

A responsive HVAC website concept for **ROYS Air Conditioning & Heating** in Phoenix, Arizona. It gives visitors a quick path from common home-comfort problems to service information and contact options.

## Highlights

- Clear service and problem sections with step-by-step guidance
- Reviews/trust content and answers to common HVAC questions
- Booking and contact calls to action, including a mobile contact dock
- Responsive React interface with animated section reveals

This repository contains the website experience, not a service-booking backend. Confirm all business details, review permissions, phone links, and claims before using it as a live customer site.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` for a production build or `npm run preview` to preview that build.

## Project structure

- `src/components/` — page sections, FAQ, booking, and shared UI
- `src/hooks/useReveal.ts` — scroll-reveal behavior
- `src/index.css` — styling

`.env.example` documents the AI Studio/runtime variables. Configure real secrets through your deployment environment and never commit API keys.