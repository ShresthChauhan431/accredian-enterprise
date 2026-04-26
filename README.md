# Accredian Enterprise — Landing Page Clone

Live Demo: [https://my_assignment_url](https://accredian-enterprise-green.vercel.app/)

## Setup Instructions

```bash
git clone https://github.com/ShresthChauhan431/accredian-enterprise.git
cd accredian-enterprise
npm install
npm run dev
```

Open http://localhost:3000

## Tech Stack

- Next.js 14 with App Router
- Tailwind CSS v4
- TypeScript

## Sections Built

- Navbar (fixed, scroll-aware)
- Hero Section (animated, stats strip)
- Features Section (8 feature cards)
- How It Works (3 step process)
- Academic Partners (6 university cards)
- Testimonials (interactive selector)
- Footer (links, social icons)

## Approach Taken

I started by analyzing the reference site at enterprise.accredian.com
and broke it down into reusable components. Each section was built
independently and then assembled in page.tsx. I focused on clean
component structure, responsive design, and visual consistency.

## AI Usage

- Claude AI helped generate the initial component structure and 
  Tailwind class combinations for each section
- I manually reviewed and adjusted spacing, colors, animations,
  and fixed Tailwind CSS v4 compatibility issues
- All animation keyframes in globals.css were debugged and written
  manually after AI-generated classes failed to render
- The overall layout decisions, font choices, and color refinements
  were made by me after iterating on AI suggestions

## What I Would Improve With More Time

- Add Framer Motion for smoother scroll-triggered animations
- Build a working lead capture form with a database (Supabase/MongoDB)
- Add a programs listing page with filtering
- Improve mobile navigation with a slide-in drawer
- Add dark mode support
- Write unit tests for components
