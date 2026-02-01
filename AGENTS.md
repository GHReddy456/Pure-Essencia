## Project Summary
Pure Essencia is a premium Indian F&B + Smart Vending startup. The project is an MVP landing page designed to bridge high-end coffee technology with a social mission to empower 10,000+ marginalized families. It showcases lyophilized formulations, IoT-integrated smart vending, and provides a franchise application system for strategic partners like IHCL (Taj) and Air India.

## Tech Stack
- Framework: Next.js (App Router, Turbopack)
- Backend: Express.js (hosted in `/api` as Vercel Serverless Functions)
- Language: TypeScript / JavaScript
- Database: MongoDB Atlas (via Mongoose)
- Styling: Tailwind CSS, Framer Motion
- UI Components: Shadcn UI, Lucide Icons
- Animation: Custom Coffee Bean particles using Framer Motion

## Architecture
- `src/app/page.tsx`: Premium landing page with coffee bean animations and background imagery.
- `api/index.js`: Express server handling `/api/franchise` routes.
- `src/app/admin/page.tsx`: Protected dashboard to view franchise submissions.
- `src/lib/models/Franchise.ts`: Mongoose model for franchise data.
- `src/components/CoffeeBeans.tsx`: Animation component for flowing coffee beans.
- `vercel.json`: Handles routing from `/api/*` to the Express server.

## User Preferences
- High-end, "Purity meets Perfection" aesthetic.
- Natural coffee visuals and flowing animations.
- Dark theme with Gold/Cream accents.
- Responsive design for premium corporate and campus environments.

## Project Guidelines
- Use relative URLs for API calls.
- Environment variables (MONGODB_URI) managed via Vercel Dashboard.
- Express logic kept in the root `/api` folder per Vercel serverless requirements.
- Maintain high visual fidelity for F&B branding.

## Common Patterns
- Framer Motion for particle systems and scroll reveals.
- Vercel Serverless Function pattern with `vercel.json` rewrites.
- Shadcn UI tables for administrative views.
