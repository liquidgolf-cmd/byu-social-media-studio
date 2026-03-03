# BYU Library — Social Media Studio

AI-powered social media content production tool for BYU Library.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import into Vercel at vercel.com/new
3. Add environment variable: `ANTHROPIC_API_KEY` = your key
4. Deploy — done!

## Local Development

```bash
npm install
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY
npm run dev
```

## Stack
- React + Vite (frontend)
- Vercel Serverless Functions (API proxy — keeps key secret)
- BYU Library branding
