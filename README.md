# VoyageAI Client

AI-powered travel planning platform — **Next.js** frontend with intelligent itinerary generation, trip management, and an interactive AI travel assistant.

**Live demo:** [https://voyage-ai-client.vercel.app](https://voyage-ai-client.vercel.app)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| UI Library | React 19 |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion 12 |
| Forms | react-hook-form + Zod |
| Data Fetching | @tanstack/react-query |
| Charts | Recharts |
| Notifications | sonner |
| Icons | react-icons |

## Features

- **AI Trip Planner** — Generate personalized itineraries with Google Gemini; refine plans via natural-language chat; save to your dashboard
- **AI Travel Chat** — Multi-turn conversational assistant for travel questions and tips
- **Trip Dashboard** — See your next trip, budget totals and spending charts, and track each trip as Planning, Upcoming or Completed
- **Destination Explorer** — Browse curated destinations with details, images, and links to plan trips
- **Saved Trips** — Heart/favorite trips and view them in a dedicated list
- **Profile Management** — Update avatar, name, email, and bio with cloud image upload (imgbb)
- **Authentication** — Cookie-based JWT sessions with route protection
- **Light and Dark Mode** — Follows your device by default; switch from the navbar, or choose Light, Dark or System on the profile page
- **Responsive Design** — Works on phones, tablets and desktops, with background video and scroll effects that respect reduced-motion settings

## Prerequisites

- **Node.js** ≥ 20.9 (required by Next.js 16)
- **VoyageAI API** running locally or deployed ([backend repo](https://github.com/raisulconnects/VoyageAI-Server))
- **imgbb API key** (optional, only needed to upload images) — get one at [api.imgbb.com](https://api.imgbb.com/)

## Environment Variables

Create a `.env.local` file in the project root:

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | In production | `http://localhost:5001/api` | Backend API base URL |
| `NEXT_PUBLIC_IMGBB_API_KEY` | No | — | imgbb API key. Without it, image uploads fail but the rest of the app works |

> **Note:** Next.js includes `NEXT_PUBLIC_` values in the JavaScript sent to the browser, so anyone visiting the site can read them. `.env.local` is ignored by Git; never put a real key in this README.

## Getting Started

```bash
# Clone and install dependencies
git clone https://github.com/raisulconnects/VoyageAI-Client.git
cd VoyageAI-Client
npm install

# Configure environment
echo "NEXT_PUBLIC_API_URL=http://localhost:5001/api" > .env.local
echo "NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_key" >> .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app. The API needs to be running too, with its `CLIENT_URL` set to this exact address, or the browser will block its requests.

To use another port, run `npm run dev -- -p 3001` and change `CLIENT_URL` on the server to match.

## Project Structure

```
VoyageAI-Client/
├── public/
│   └── videos/                   # Background videos and their poster images
├── src/
│   ├── app/
│   │   ├── (dashboard)/          # Authenticated routes (requires login)
│   │   │   ├── dashboard/        # Trip dashboard with charts
│   │   │   │   └── trips/[id]/   # Trip detail, with edit/ for editing
│   │   │   ├── ai-planner/       # AI itinerary generator
│   │   │   ├── ai-chat/          # AI travel chat
│   │   │   ├── my-trips/         # Trip listing with filters
│   │   │   ├── saved-trips/      # Saved/favorited trips
│   │   │   ├── add-destination/  # Create a trip by hand
│   │   │   ├── manage-destinations/ # Manage your trips
│   │   │   └── profile/          # Profile and appearance settings
│   │   ├── (public)/             # Public routes (no auth required)
│   │   │   ├── explore/          # Destination explorer
│   │   │   ├── destinations/[id]/ # Destination detail
│   │   │   ├── login/            # Login form
│   │   │   ├── register/         # Registration form
│   │   │   ├── about/            # About page
│   │   │   ├── contact/          # Contact page
│   │   │   ├── privacy/          # Privacy policy
│   │   │   └── terms/            # Terms of service
│   │   ├── page.jsx              # Landing page
│   │   ├── layout.js             # Root layout (fonts, theme, providers, Navbar)
│   │   └── globals.css           # Tailwind theme, light/dark colours, shared classes
│   ├── components/
│   │   ├── layout/               # Navbar, UserMenu, Sidebar, Footer, AuthShell
│   │   ├── cards/                # TripCard, DestinationCard
│   │   ├── common/               # Input, Modal, ImageUpload, Chat, ThemeControls, ...
│   │   └── sections/             # Home page sections and the dashboard's NoTripsCard
│   ├── context/
│   │   └── AuthContext.jsx       # Auth state management (cookie-based)
│   ├── hooks/
│   │   └── useMediaQuery.js      # Screen size and reduced-motion hooks
│   ├── lib/
│   │   ├── api.js                # fetch wrapper with credentials
│   │   ├── theme.js              # Light/dark theme state
│   │   ├── theme-script.js       # Sets the theme before the first paint
│   │   └── ui.js                 # Shared UI helpers
│   └── providers/                # React Query and themed toast providers
├── next.config.mjs               # Allowed image domains
└── .env.local                    # Local environment variables (you create this)
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Deployment

### Deploy to Vercel

1. Push to a GitHub repo
2. Import into [Vercel](https://vercel.com/new)
3. Vercel auto-detects Next.js — just add the environment variables below

### Environment Variables (Vercel Dashboard)

```
NEXT_PUBLIC_API_URL=https://your-backend.vercel.app/api
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_key
```

The `NEXT_PUBLIC_` prefix embeds these values at build time, so a redeploy is required after changing them.

## Related

- **API Backend:** [VoyageAI API](https://github.com/raisulconnects/VoyageAI-Server)

## License

ISC
