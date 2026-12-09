# Yashank Garg: Portfolio

Personal developer portfolio built with Next.js 16, TypeScript and Tailwind CSS. It has a live GitHub projects feed, an MDX blog, and a Gemini-powered AI assistant. Hosted free on Vercel.

## Stack
Next.js (App Router), React 19, TypeScript, Tailwind CSS 3, next-themes, next-mdx-remote, Gemini API.

## Run locally
```bash
npm install
cp .env.example .env.local   # add GEMINI_API_KEY and GEMINI_MODEL
npm run dev
```

## Content
- Profile, projects, skills: `data/portfolio-content.json`
- Chatbot knowledge: `data/knowledge.json`, `data/chatbot-system-prompt.txt`
- Blog posts: `content/blog/*.mdx`