# Stack Picker — Build Your Tech Stack

<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>

A pixel-perfect clone of [arjaythedev.com/stack-picker](https://www.arjaythedev.com/stack-picker) — rebuilt as an interactive Next.js app. Click through layers to build your dev stack, export a PNG diagram, or copy a ready-to-paste prompt.

**Author:** Ori Lux  
**Original by:** Arjay McCandless

## Features

- **19 tech stack layers** — Mobile/App, Frontend, Styling, Backend, Compute, Database, ORM, Auth, Storage, Monitoring, Analytics, Email, Payments, AI, Search, CMS, CI/CD, and more
- **116+ tech logos** — locally hosted with remote fallback
- **Click to select / click to deselect** — picks appear in the bottom bar
- **Copy prompt** — generates a ready-to-paste AI prompt with your selected stack
- **Download PNG** — renders a clean card-grid image of your stack
- **Download diagram** — renders a full system architecture diagram with connected layers
- **Email gate** — one-time unlock for downloads

## Quick Start

```bash
npm install
npm run dev     # → http://localhost:3000
```

## Commands

| Command                | Description                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start dev server                     |
| `npm run build`        | Production build                     |
| `npm run lint`         | ESLint check                         |
| `npm run typecheck`    | TypeScript check                     |
| `npm run check`        | Lint + typecheck + build             |

---

## Deployment Guide

### Option 1: Vercel (Recommended)

**Manual:**

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import repo
3. Framework preset: **Next.js**
4. Environment: `NODE_VERSION=24`
5. Deploy — Vercel auto-detects `next.config.ts`

**Via GitHub Actions (CI/CD):**

1. Add these secrets to your GitHub repo:
   - `VERCEL_TOKEN` — from [Vercel Tokens](https://vercel.com/account/tokens)
   - `VERCEL_ORG_ID` — run `vercel whoami` locally to find your org ID
   - `VERCEL_PROJECT_ID` — from your Vercel project settings

2. Push to `master` or `main` — the `.github/workflows/deploy-vercel.yml` workflow auto-deploys.

**Via Vercel Actions (Vercel's native GitHub integration):**

1. Install the [Vercel for GitHub](https://vercel.com/docs/deployments/git) app
2. Import your repo in Vercel dashboard
3. Every push auto-deploys with Preview & Production environments
4. PRs get auto-generated preview URLs
5. No secrets needed — Vercel manages deployment tokens internally

---

### Option 2: AWS S3 + CloudFront

**Prerequisites:**
- AWS account with S3 bucket + CloudFront distribution
- IAM user with `s3:PutObject`, `s3:DeleteObject`, `cloudfront:CreateInvalidation`

**Steps:**

1. Create an S3 bucket (e.g. `stack-picker.example.com`)
2. Enable **Static website hosting** on the bucket
3. Create a CloudFront distribution pointing to the S3 bucket
4. Add these secrets to GitHub:
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`
   - `AWS_S3_BUCKET` — your bucket name
   - `CLOUDFRONT_DISTRIBUTION_ID` — optional, for cache invalidation

5. Push to `master`/`main` — workflow auto-deploys via `.github/workflows/deploy-s3.yml`

**Manual deploy:**

```bash
npm run build
NEXT_CONFIG_OUTPUT=export npm run build

aws s3 sync out/ s3://your-bucket --delete

aws s3 sync out/ s3://your-bucket \
  --cache-control "public, max-age=31536000, immutable" \
  --exclude "*.html"

aws s3 sync out/ s3://your-bucket \
  --cache-control "public, max-age=0, must-revalidate" \
  --include "*.html"

aws cloudfront create-invalidation \
  --distribution-id YOUR_DIST_ID \
  --paths "/*"
```

**S3 bucket policy** (enable public read):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket/*"
    }
  ]
}
```

---

### Option 3: Google Cloud Storage

**Prerequisites:**
- GCP project with a Cloud Storage bucket
- Service account with `storage.objectAdmin` role

**Steps:**

1. Create a GCS bucket: `gsutil mb gs://your-bucket`
2. Add these secrets to GitHub:
   - `GCP_SA_KEY` — full JSON key of your service account
   - `GCS_BUCKET` — your bucket name

3. Push to `master`/`main` — workflow auto-deploys via `.github/workflows/deploy-gcs.yml`

**Manual deploy:**

```bash
NEXT_CONFIG_OUTPUT=export npm run build

gsutil -m rsync -d -r out/ gs://your-bucket

gsutil -m setmeta \
  -h "Cache-Control: public, max-age=31536000, immutable" \
  "gs://your-bucket/_next/static/**"

gsutil -m setmeta \
  -h "Cache-Control: public, max-age=0, must-revalidate" \
  "gs://your-bucket/*.html"

gsutil iam ch allUsers:objectViewer gs://your-bucket
```

**Serve via LB + CDN** (recommended):
- Create a GCP External HTTPS Load Balancer
- Backend: Cloud Storage bucket
- Enable Cloud CDN for `/ _next/static/*`

---

### Option 4: Azure Container Apps

**Prerequisites:**
- Azure subscription
- Azure Container Registry (ACR)
- Azure Container App

**Steps:**

1. Create resources:

```bash
az group create --name my-rg --location westeurope

az acr create --resource-group my-rg \
  --name myregistry --sku Basic --admin-enabled true

az containerapp create \
  --name stack-picker \
  --resource-group my-rg \
  --image myregistry.azurecr.io/stack-picker:latest \
  --registry-server myregistry.azurecr.io \
  --ingress external \
  --target-port 3000
```

2. Add these secrets to GitHub:
   - `AZURE_CREDENTIALS` — output of `az ad sp create-for-rbac`
   - `AZURE_RESOURCE_GROUP` — e.g. `my-rg`
   - `AZURE_CONTAINER_APP` — e.g. `stack-picker`
   - `AZURE_REGISTRY` — e.g. `myregistry`

3. Push to `master`/`main` — workflow auto-deploys via `.github/workflows/deploy-azure.yml`

**Manual deploy:**

```bash
docker build -t myregistry.azurecr.io/stack-picker:latest .
docker push myregistry.azurecr.io/stack-picker:latest

az containerapp update \
  --name stack-picker \
  --resource-group my-rg \
  --image myregistry.azurecr.io/stack-picker:latest
```

---

### Option 5: Docker (any cloud)

```bash
docker compose up app --build    # build & run on :3000
docker compose up dev --build    # dev mode on :3001
```

Push the image to any container registry (Docker Hub, GitHub Container Registry, ACR, ECR, GCR, Artifact Registry) and deploy to:
- **AWS:** ECS / EKS / App Runner / EC2
- **GCP:** Cloud Run / GKE / Compute Engine
- **Azure:** Container Apps / AKS / App Service

---

## GitHub Actions Summary

| Workflow File                                   | Platform     | Trigger                    |
| ----------------------------------------------- | ------------ | -------------------------- |
| `.github/workflows/deploy-vercel.yml`           | Vercel       | Push to master/main        |
| `.github/workflows/deploy-s3.yml`               | AWS S3+CF    | Push to master/main        |
| `.github/workflows/deploy-gcs.yml`              | GCS          | Push to master/main        |
| `.github/workflows/deploy-azure.yml`            | Azure CA     | Push to master/main        |
| `.github/workflows/ci.yml`                      | CI only      | Push & PR to master/main   |

Each workflow runs lint + typecheck + build before deploying.

---

## GitHub Secrets Reference

| Secret                      | Used By         | Description                                  |
| --------------------------- | --------------- | -------------------------------------------- |
| `VERCEL_TOKEN`              | deploy-vercel   | Vercel API token                             |
| `VERCEL_ORG_ID`             | deploy-vercel   | Vercel organization ID                       |
| `VERCEL_PROJECT_ID`         | deploy-vercel   | Vercel project ID                            |
| `AWS_ACCESS_KEY_ID`         | deploy-s3       | AWS IAM access key                           |
| `AWS_SECRET_ACCESS_KEY`     | deploy-s3       | AWS IAM secret key                           |
| `AWS_S3_BUCKET`             | deploy-s3       | S3 bucket name                               |
| `CLOUDFRONT_DISTRIBUTION_ID`| deploy-s3       | CloudFront distribution ID (optional)        |
| `GCP_SA_KEY`                | deploy-gcs      | GCP service account JSON key                 |
| `GCS_BUCKET`                | deploy-gcs      | GCS bucket name                              |
| `AZURE_CREDENTIALS`         | deploy-azure    | Azure service principal JSON                 |
| `AZURE_RESOURCE_GROUP`      | deploy-azure    | Azure resource group name                    |
| `AZURE_CONTAINER_APP`       | deploy-azure    | Azure Container App name                     |
| `AZURE_REGISTRY`            | deploy-azure    | Azure Container Registry name                |

---

## Tech Stack

- **Next.js 16** — App Router, React 19, TypeScript strict
- **shadcn/ui** — Radix primitives + Tailwind CSS v4
- **Tailwind CSS v4** — dark theme with oklch design tokens
- **Canvas API** — PNG stack diagrams and system architecture rendering
- **html2canvas** — image capture

## Project Structure

```
src/
  app/
    layout.tsx      # Root layout, fonts, metadata
    page.tsx        # Stack Picker main page (client component)
    globals.css     # Tailwind + design tokens
  components/
    ui/button.tsx   # shadcn button primitive
  lib/utils.ts      # cn() utility
public/
  images/
    logos/          # 116 downloaded tech logos (PNG)
  seo/              # Favicon
scripts/
  download-assets.mjs   # Logo downloader
  download-seo.mjs      # SEO asset downloader
.github/workflows/
  ci.yml                # Lint + typecheck + build
  deploy-vercel.yml     # Deploy to Vercel
  deploy-s3.yml         # Deploy to AWS S3 + CloudFront
  deploy-gcs.yml        # Deploy to Google Cloud Storage
  deploy-azure.yml      # Deploy to Azure Container Apps
vercel.json             # Vercel project config
Dockerfile              # Multi-stage Docker build
docker-compose.yml      # App + dev containers
```

## License

MIT
