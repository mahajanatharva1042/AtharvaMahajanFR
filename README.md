# Atharva Mahajan — Portfolio

**Specialized Hardware & Backend Developer · Full-Time Freelancer**

This is the source for my personal portfolio: a Next.js 16 site with Framer Motion, Tailwind CSS, React Three Fiber and an interactive 3D workspace at `/3d`. I've been freelancing full-time since June 2025 and have delivered 50+ client products.

## What's inside

- **Live portfolio** — projects, experience, skills, timeline, open-source and contact form
- **3D workspace** (`/3d`) — an explorable room with laptop, tablet, TV and phone screens
- **API routes** — GitHub stats, contact email delivery (Resend), visit tracking, about/profile/projects/experience data
- **Tests** — Vitest unit tests and Playwright end-to-end tests

## Featured projects

Public reference builds below — most client products stay private under NDA.

### [Checkerboard-Rendering](https://github.com/mahajanatharva1042/Checkerboard-Rendering)
Native ASI graphics mod bringing PS4 Pro-style 2× MSAA temporal checkerboard reconstruction to Red Dead Redemption 2 on PC. C++20, Vulkan 1.3, DirectX 12, HLSL/GLSL compute.

### [Edge-Optimized POS Analytics](https://github.com/mahajanatharva1042/Edge-Optimized-POS-Analytics)
KAN-gated edge–cloud architecture that routes retail analytics between a POS terminal's iGPU and cloud GPUs without touching checkout latency. PyTorch, pykan, ONNX Runtime, FastAPI, K3s.

### [PayNow](https://github.com/mahajanatharva1042/PayNow)
A 50+ screen Flutter digital wallet and personal-finance demo running entirely on-device across all six Flutter platforms.

## Stack

C++20 · Vulkan · DirectX 12 · HLSL/GLSL · Python · PyTorch · ONNX Runtime · FastAPI · K3s · Docker · Flutter/Dart · React · Next.js · TypeScript · TensorFlow · Firebase · PostgreSQL · SQLite

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
npm test         # vitest
npm run test:e2e # playwright
```

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used for metadata, sitemap and robots |
| `CONTACT_EMAIL` | Inbox that receives contact-form messages |
| `RESEND_API_KEY` | Resend key for contact-form email delivery (optional) |

## Content

All site content lives in [`lib/data.ts`](lib/data.ts). Education, certifications, hackathons and LeetCode are intentionally hidden until data is added — add entries to those arrays (and a LeetCode handle in `app/api/leetcode-*`) to bring the sections back.

## Contact

- **Email:** [mahajanatharvafr@gmail.com](mailto:mahajanatharvafr@gmail.com)
- **GitHub:** [@mahajanatharva1042](https://github.com/mahajanatharva1042)
- **X:** [@MahajanAtharvFR](https://x.com/MahajanAtharvFR)
# AtharvaMahajanFR
