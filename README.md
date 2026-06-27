# CodeCanvas

> Turn logic into visual understanding.

AI-powered coding visualization platform that explains algorithms and animates code execution in real-time.

## Features

- **Explain Problem** — Paste any LeetCode/interview problem and get:
  - Human-friendly explanation
  - Brute force + optimal solutions
  - Time/space complexity
  - Step-by-step dry run
  - Interactive visualization

- **Animate Code** — Paste any source code and watch:
  - Line-by-line execution
  - Variables, arrays, hashmaps updating live
  - Stack/queue/tree visualizations
  - AI narration of every step

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Editor**: Monaco Editor
- **State**: Zustand
- **AI**: Anthropic Claude API
- **Visualization**: Custom SVG + CSS animations

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
4. Add your Anthropic API key to `.env.local`:
   ```
   ANTHROPIC_API_KEY=your_key_here
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy to Vercel with one click. Make sure to add `ANTHROPIC_API_KEY` as an environment variable.

## Supported Languages

Python, JavaScript, TypeScript, Java, C++, C, Go

## Usage

### Explain Problem
1. Navigate to `/explain-problem`
2. Paste any coding problem text
3. Click "Explain Problem"
4. Browse tabs: Explanation → Brute Force → Optimal → Dry Run → Visualize

### Animate Code
1. Navigate to `/animate-code`
2. Paste code or load an example
3. Click "Visualize"
4. Use Play/Pause/Step controls to walk through execution
5. Watch variables, arrays, and data structures update in the right panel
