# Chef's Scribe - AI Recipe Digitizer

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bilbywilby/chef-s-scribe-ai-recipe-digitizer)

Chef's Scribe is a visually immersive web application that bridges the gap between culinary heritage and the digital age. It serves as a modern digital archivist for home cooks and chefs, allowing them to upload photos of handwritten or printed recipe cards and instantly convert them into beautifully structured, scalable digital formats.

The application features a stunning split-screen interface where users can view their original recipe image alongside the digitized text, utilizing simulated high-precision OCR and Natural Language Parsing pipeline to identify ingredients, quantities, units, and instructions.

## ✨ Key Features

- **Smart Ingestion Engine**: Drag-and-drop zone with visual feedback for recipe images.
- **Intelligent Editor**: Specialized form interface that handles fractional quantities (e.g., '1 1/2'), normalizes units (e.g., 'tbsp'), and structures step-by-step instructions.
- **Heirloom Card Renderer**: Dedicated view that renders the parsed data into a printable, shareable, aesthetically pleasing 'Recipe Card' with elegant typography and layout.
- **Digital Pantry**: Dashboard to view and manage previously digitized recipes (using local storage persistence).
- **Responsive Design**: Flawless experience across all devices, with mobile-optimized tabbed views.
- **Visual Excellence**: Modern UI with smooth animations, micro-interactions, and professional polish using shadcn/ui and Tailwind CSS.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, React Router, Zustand (state management), Framer Motion (animations)
- **UI Library**: shadcn/ui, Tailwind CSS 3, Lucide React (icons)
- **Core Libraries**:
  - `react-dropzone` (file uploads)
  - `react-zoom-pan-pinch` (image viewer)
  - `tesseract.js` (OCR - Phase 2+)
  - `react-resizable-panels` (split-pane layouts)
  - `react-hook-form` + Zod (forms/validation)
- **Utilities**: clsx, tailwind-merge, sonner (toasts), react-use
- **Backend/Deployment**: Cloudflare Workers (Hono), TanStack Query, LocalStorage (mock persistence)
- **Dev Tools**: ESLint, TypeScript, Bun (package manager)

## 🚀 Quick Start

### Prerequisites

- Bun 1.0+ (install via [bun.sh](https://bun.sh))
- Node.js 18+ (for some dev tools)
- Cloudflare account (for deployment)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd chefs_scribe
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Run in development mode:
   ```bash
   bun dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage

1. **Landing Page**: View the hero section and start a new recipe digitization.
2. **Studio View**: Upload an image via drag-and-drop. View the source image on the left and edit parsed data (ingredients, steps) on the right.
3. **Preview & Export**: Generate a beautiful recipe card preview and export as JSON or print.
4. **Dashboard**: Browse saved recipes with search and filtering.

All data is persisted client-side via LocalStorage for instant demos.

## 🔧 Development

- **Scripts**:
  ```bash
  bun dev          # Start dev server
  bun build        # Build for production
  bun lint         # Run ESLint
  bun preview      # Preview production build
  ```

- **Adding Routes**: Edit `src/main.tsx` using `createBrowserRouter`. Use `<Link>` from `react-router-dom` for navigation.
- **API Routes**: Add endpoints in `worker/userRoutes.ts` (Hono-powered).
- **UI Components**: Leverage shadcn/ui from `@/components/ui/*`. Customize Tailwind in `tailwind.config.js`.
- **State Management**: Use Zustand stores with primitive selectors to avoid re-render loops.
- **Testing**: Ensure no infinite loops (strict rules enforced). Test responsiveness across devices.

## ☁️ Deployment

Deploy to Cloudflare Workers with one command:

```bash
bun deploy
```

This builds the app and deploys via Wrangler. Your app will be live at `https://<project-name>.workers.dev`.

For custom domains or advanced config, edit `wrangler.jsonc`.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bilbywilby/chef-s-scribe-ai-recipe-digitizer)

## 🤝 Contributing

1. Fork the repo and create a feature branch.
2. Install dependencies with `bun install`.
3. Make changes and ensure `bun lint` passes.
4. Submit a PR with detailed description.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙌 Acknowledgments

Built with ❤️ using Cloudflare Workers, shadcn/ui, and Tailwind CSS. Inspired by recipe digitization needs for culinary heritage preservation.