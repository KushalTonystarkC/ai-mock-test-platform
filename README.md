# Prepbest

AI-powered mock test platform for NEET, JEE Main, and CUET.

## Run locally

**Prerequisites:** Node.js 18+

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set your `GEMINI_API_KEY`
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000)

## What it does

- **Students:** Pick an exam → take a full mock → get AI breakdown + study plan
- **Admins:** Generate questions with AI and manage the question bank

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the current system design and roadmap.
