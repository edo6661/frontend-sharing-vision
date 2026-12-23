# Post Article Frontend

Web interface for creating, editing, organizing, and previewing articles, connected to the Post Article REST API.

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Icons**: Lucide React
- **Container & Web Server**: Multi-stage Docker (`node:22-alpine` -> `nginx:1.27-alpine`)

## Project Structure

```text
.
├── src/
│   ├── components/
│   │   ├── navigation/
│   │   ├── posts/
│   │   ├── preview/
│   │   ├── ArticleForm.tsx
│   │   ├── ErrorAlert.tsx
│   │   ├── FormField.tsx
│   │   ├── Layout.tsx
│   │   ├── PageHeader.tsx
│   │   └── Pagination.tsx
│   ├── constants/
│   ├── hooks/
│   ├── pages/
│   │   ├── AddNewPage.tsx
│   │   ├── AllPostsPage.tsx
│   │   ├── EditArticlePage.tsx
│   │   └── PreviewPage.tsx
│   ├── routes/
│   │   └── AppRoutes.tsx
│   ├── services/
│   │   └── articleApi.ts
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .env.prod.example
├── docker-compose.prod.yml
├── Dockerfile
└── nginx.conf
```

## Prerequisites

- Node.js `22+` and `npm`
- Running Post Article Backend API (default `http://localhost:8080`)
- Docker (for containerized builds)

## Local Development

1. Copy the example environment file:

```bash
cp .env.example .env
```

2. Ensure `VITE_API_BASE_URL` in `.env` points to your backend API (default: `http://localhost:8080`).

3. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

The application is served at `http://localhost:5173`.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Run TypeScript project build and Vite production bundle |
| `npm run lint` | Run ESLint across the project |
| `npx tsc --noEmit` | Run TypeScript type checking |
| `npm run preview` | Preview the production build locally |

## Pages Overview

- **All Posts (`/`)**: Displays articles grouped into **Published**, **Drafts**, and **Trashed** tabs with pagination, quick edit navigation, move-to-trash (`thrash`) action, and permanent deletion from the **Trashed** tab.
- **Add New (`/posts/new`)**: Form for creating an article (`Title`, `Category`, `Content`) with live character-count indicators, field-level validation feedback, and **Publish** or **Draft** actions.
- **Edit Article (`/posts/:id/edit`)**: Loads an existing article by ID into the shared form with its current status badge and updates it as **Publish** or **Draft**.
- **Preview (`/preview`)**: Editorial reading view showing published articles (`status: "publish"`) with pagination and expandable article excerpts.

## Production Deployment

1. Build the production image with the target API URL:

```bash
docker build --build-arg VITE_API_BASE_URL=https://api-article.edawg.my.id -t article-frontend .
```

2. Or run the prebuilt image with Docker Compose using `.env.prod.example` as a reference:

```bash
cp .env.prod.example .env.prod
docker compose -f docker-compose.prod.yml up -d
```

The production compose binds Nginx on `100.68.87.58:3031:80` behind `https://article.edawg.my.id`, with `nginx.conf` handling SPA history fallback (`try_files $uri $uri/ /index.html;`).

### CI/CD Workflows

- `.github/workflows/ci.yml`: Runs `npm ci`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` on pushes and pull requests to `main`.
- `.github/workflows/cd.yml`: Builds and pushes the image to `ghcr.io/edo6661/frontend-sharing-vision` on pushes to `main` with `VITE_API_BASE_URL`, connects via Tailscale, and deploys over SSH using `docker compose -f docker-compose.prod.yml up -d --force-recreate` with `docker inspect` verification.
