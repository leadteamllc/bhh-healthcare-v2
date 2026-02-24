# BHH Demo - Blessed Hope Healthcare

Demo deployment of the Blessed Hope Healthcare website.

## 🚀 Quick Deploy to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/ICholding/bhh-demo)

## 📁 Project Structure

```
bhh-demo/
├── index.html          # Main entry point
├── splash.html         # Splash page
├── css/                # Stylesheets
│   ├── tailwind.css   # Tailwind source
│   └── main.css       # Compiled CSS (generated)
├── assets/             # Images and static assets
│   └── images/
├── public/             # Public files
│   ├── favicon.ico
│   └── manifest.json
└── package.json
```

## 🛠️ Local Development

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/ICholding/bhh-demo.git
cd bhh-demo

# Install dependencies
npm install

# Start development server (watches CSS changes)
npm run dev
```

### Build for Production

```bash
# Build CSS and copy assets to dist/
npm run build

# Preview production build
npm start
```

## 🌐 Render Deployment Settings

If deploying manually on Render, use these settings:

| Setting | Value |
|---------|-------|
| **Runtime** | Node |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Publish Directory** | `dist` |

### Environment Variables

| Variable | Value | Required |
|----------|-------|----------|
| `NODE_ENV` | `production` | Yes |

## 📋 Deployment Checklist

- [ ] Repository pushed to GitHub
- [ ] Render account connected to GitHub
- [ ] Build command set to `npm install && npm run build`
- [ ] Publish directory set to `dist`
- [ ] Auto-deploy enabled (optional)

## 🔧 Build Process

The build process:
1. Installs dependencies (`npm install`)
2. Compiles Tailwind CSS (`npm run build:css`)
3. Copies static files to `dist/` directory:
   - HTML files
   - CSS files
   - Assets (images)
   - Public files

## 📝 Notes

- This is a static HTML site with Tailwind CSS
- No backend server required
- Served using `serve` package for production
- CSS is compiled at build time

## 📄 License

MIT