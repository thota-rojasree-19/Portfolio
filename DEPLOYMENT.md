# Deployment Guide — Thota Rojasree Portfolio

## Local Development
```bash
cd portfolio
npm install
npm run dev        # → http://localhost:3000
```

## Build for Production
```bash
npm run build      # creates /dist folder
npm run preview    # preview production build locally
```

## Deploy to Vercel (Recommended)

### Option 1 — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 2 — GitHub + Vercel Dashboard
1. Push code to GitHub
2. Go to https://vercel.com/new
3. Import your GitHub repo
4. Set Root Directory: `portfolio`
5. Framework Preset: Vite
6. Add Environment Variables (see below)
7. Click Deploy

## Environment Variables on Vercel
In Vercel Dashboard → Settings → Environment Variables, add: