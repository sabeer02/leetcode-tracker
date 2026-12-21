# Leetcoderz — DSA Dashboard, Study Guides & Editable Roadmap

**Leetcoderz** is a full-stack LeetCode management dashboard, spaced-repetition tracker, and interactive NeetCode-style roadmap tree. It includes **233 curated DSA problems** across **34 pattern topics** and **6 progressive tracks**, complete with real-life analogies, animated black-and-white step-by-step diagrams, and simple + optimal Python solutions.

---

## Screenshots

### Overview Dashboard
![Overview Dashboard](docs/screenshots/01-dashboard.png)

### Questions Manager
![Questions Manager](docs/screenshots/02-questions.png)

### Interactive Study Guide & Animated B&W Diagram
![Study Guide & Animated Diagram](docs/screenshots/03-study-guide-diagram.png)

### Interactive 34-Topic Roadmap Tree
![Interactive Roadmap Tree](docs/screenshots/04-roadmap-tree.png)

---

## Features

- **LeetCode Profile Sync (Two-Tier):**
  - **Tier 1 (Public GraphQL):** Link your LeetCode username on the dashboard to fetch your total solved breakdown (Easy / Medium / Hard) and sync your 20 most recent accepted submissions.
  - **Tier 2 (Chrome / Brave Extension):** Load the included Manifest V3 extension (`extension/`) to sync your **entire** solved and attempted history in one click.
- **Auto-Calculated Confidence & Spaced Repetition:**
  - Confidence scores (`1–5`) are automatically computed from solve recency, attempt outcome, solve speed vs. difficulty target, and revisit consistency (with manual override anytime).
  - Automatically schedules `nextReviewAt` and surfaces overdue problems in the **Due for Review** queue (`/questions?due=true`).
- **233 Interactive Study Guides (`/questions/[problemId]`):**
  - Problem description, sample I/O, and constraints.
  - Real-life analogy with a concept-to-real-world mapping table.
  - **Spoiler-hidden by default:** Animated monochrome (B&W) step-by-step SVG diagram player (arrays, sliding windows, 2D grids, and graphs/trees) + Simple & Optimal Python solutions.
- **Editable NeetCode-Style Roadmap Tree (`/roadmap`):**
  - Interactive React Flow graph with View Mode (click any topic pill to open its question checklist) and Edit Mode (drag nodes, add/remove topics, connect prerequisite edges, Auto-Layout, and Save Layout).
- **Cloud-Native Ready:**
  - Multi-stage `Dockerfile`, `docker-compose.yml` (`postgres:16-alpine`), and a full Helm chart (`charts/leetcode-tracker/`) with Bitnami PostgreSQL, Prisma migration Job, and scheduled sync `CronJob`.

---

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide React
- **Visualizations:** React Flow (`@xyflow/react`), Custom Interactive Monochrome SVG Player
- **Backend & DB:** Next.js Route Handlers, Zod, Prisma ORM 6, PostgreSQL 16
- **Extension:** Chromium Manifest V3 (`extension/`)
- **Infra:** Docker, Docker Compose, Kubernetes, Helm

---

## Quick Start (Local Development)

### Prerequisites
- **Node.js 20+** and **npm**
- **Docker** (for PostgreSQL)

### 1. Clone & Install
```bash
git clone https://github.com/sabeer02/leetcode-tracker.git
cd leetcode-tracker
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```
The default `.env.example` is pre-configured to work with the local Docker Compose PostgreSQL container.

### 3. Start PostgreSQL & Push Schema
```bash
docker compose up -d db
npm run db:push
```

### 4. Run the App
```bash
npm run dev
```
Open **http://localhost:3000** in your browser.

### 5. Load the 34-Topic Master Roadmap
1. Go to **Questions** (`/questions`) and click **Load Master Roadmap (34 Topics)**.
2. Return to the **Dashboard** (`/`), enter your LeetCode username, and click **Sync Profile**.

---

## Companion Browser Extension (Chrome / Brave)

To sync **all** of your older solved problems (beyond LeetCode's public 20-recent-AC API limit):

1. Open `chrome://extensions` (or `brave://extensions`).
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select the `extension/` folder inside this repository.
4. Open any `https://leetcode.com` tab while signed in, click the **Leetcoderz Sync** extension icon, and click **Sync All Solved to Dashboard**.

---

## Docker & Kubernetes (Helm) Deployment

### Build Docker Image
```bash
docker build -t leetcode-tracker:0.1.0 .
```

### Deploy with Helm (includes Bitnami PostgreSQL)
```bash
helm dependency update charts/leetcode-tracker
helm upgrade --install leetcode-tracker charts/leetcode-tracker \
  --namespace leetcode --create-namespace
```
For local `kind` / `minikube` / `k3s` clusters, pass `-f charts/leetcode-tracker/values-dev.yaml`.

---

## Useful Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production standalone bundle |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run db:push` | Push Prisma schema to PostgreSQL |
| `npm run db:studio` | Open Prisma Studio database GUI |
