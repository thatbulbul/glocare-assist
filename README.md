# Glocare Assist - B2B Virtual Assistant Services Website

A modern, professional B2B website for Glocare Assist, a global virtual assistant and business services provider.

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS
- **Routing**: TanStack Router
- **UI Components**: Custom components with Radix UI primitives
- **Icons**: Lucide React
- **State Management**: React Query

## Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI with Tailwind CSS
- ✅ SEO-optimized structure
- ✅ Fast loading with Vite
- ✅ Type-safe with TypeScript
- ✅ Accessible components
- ✅ Contact form with validation
- ✅ Blog structure ready for CMS

## Pages

- Home
- About Us
- Services (with individual service detail pages)
- Industries We Serve
- How It Works
- Why Choose Us
- Testimonials
- Blog
- Contact Us

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or pnpm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd glocare-assist
```

2. Navigate to frontend directory
```bash
cd frontend
```

3. Install dependencies
```bash
npm install
```

4. Start development server
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── ui/         # UI components (Button, Card, etc.)
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── pages/          # Page components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Adding Images

Place images in the `public/` folder. They will be accessible at the root path:

```tsx
<img src="/your-image.png" alt="Description" />
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme.

### Components

UI components are located in `src/components/ui/`. Modify them to match your design requirements.

## Deployment

Build the project:
```bash
npm run build
```

The `dist/` folder will contain the production-ready files. Deploy to any static hosting service (Vercel, Netlify, AWS S3, etc.).

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - Glocare Assist

## Contact

For questions or support, visit our [Contact Page](http://localhost:3000/contact)