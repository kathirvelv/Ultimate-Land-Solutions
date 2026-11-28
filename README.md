# Ultimate Land Solutions — Smithfield Excavation & Demolition

A modern, high-performance, mobile-responsive multi-page website built with **React**, **Vite**, **Tailwind CSS**, and **React Router**, engineered specifically for **Ultimate Land Solutions** in Smithfield, NC (serving Johnston County and Greater Triangle East).

---

## 🚜 Live Content & Architecture

### 1. Home Page (`/`)
- **Hero Section**: High-Value Earthwork, Excavation & Demolition Across Johnston County. Large equipment visual backdrop with bold typography, primary bid CTA, and fleet showcase link.
- **Trust & Credentials Ribbon**:
  - Fully Licensed NC Contractor
  - General Liability & Equipment Insured
  - Heavy Commercial & Residential Capability
  - Rapid GC Procurement Turnaround
- **Our Services Summary**:
  - Lot Clearing & Grubbing
  - Commercial & Residential Pad Grading
  - Pond Excavation & Cleanouts
  - Demolition & Site Prep
- **Why General Contractors Choose Us**: Fast procurement turnaround, guaranteed compaction standards, certified operators, and modern heavy equipment fleet.
- **Jobsite Benchmarks & Local Coverage**: 100% 1st-run compaction pass, 500+ acres prepped, 24-48h estimate SLA, and full coverage of Johnston County municipalities (Smithfield, Clayton, Selma, Benson, Kenly, Archer Lodge, Four Oaks, Princeton, Cleveland).

### 2. Excavation & Grading Services (`/services`)
- **Heavy Equipment Fleet Showcase**:
  - **Track Excavators**: 20T-35T high-capacity models with hydraulic thumbs and ditching buckets.
  - **Bulldozers**: Precision crawler dozers with 6-way PAT blades for laser finish grading.
  - **Skid Steers / Compact Track Loaders**: CTLs equipped with root rakes, bush hogs, and grading attachments.
  - **Dump Trucks**: Tri-axle heavy haulers for fill dirt, topsoil, and structural stone hauling.
- **Detailed Engineering Deliverables**: In-depth breakdowns of tolerances, equipment dispatched, and soil applications.
- **Johnston County Project Case Studies**:
  - **Case Study 1**: Commercial Building Pad Prep — Smithfield, NC (4 acres cleared in 8 days, 100% compaction pass on first run).
  - **Case Study 2**: Residential Development Acreage Clearing — Clayton, NC (Multi-lot access and sub-base prepped ahead of schedule).

### 3. Request Project Bid (`/request-bid`)
- **Multi-Step Acreage & Earthwork Price Inquiry Form**:
  - **Step 1**: Project Type Selection (`Commercial Pad Grading`, `Residential Lot Clearing`, `Pond Excavation`, `Demolition`, `Other Earthwork`) + Interactive Acreage Selector.
  - **Step 2**: Jobsite Location in Johnston County, Desired Start Date & Timeline Restrictions.
  - **Step 3**: Contact & GC Business Information (Contractor Role, Direct Phone, Email).
  - **Step 4**: File Upload Dropzone for Site Plans, Soil Reports, or Blueprints (with live document preview and remove controls).
- **Direct Support & Vendor Check Contact Card**: Direct line to dispatch `(910) 631-8460` and instant vendor package email.

---

## 🎨 Vector Logo & Brand Assets

The custom vector logo incorporates an industrial hexagon badge, an excavator arm and heavy-duty bucket cutting through layered earthwork, paired with modern high-contrast typography:
- `src/components/Logo.jsx`: Responsive React component supporting full horizontal and compact mark variants.
- `public/logo.svg`: Scalable vector brand logo.
- `public/favicon.svg`: High-visibility vector favicon.

---

## 📱 Mobile Responsiveness & Navigation Bar

- **Sticky Navigation**: Smooth backdrop blur (`bg-stone-900/95 backdrop-blur-md`) with subtle border.
- **Top Utility Announcement Ribbon**: Displays direct dispatch phone `(910) 631-8460`, location, operating hours, and licensing badge.
- **Mobile Drawer**: Animated slide-down menu with touch-friendly navigation, quick tap-to-call button, and bid request CTA.
- **Zero Layout Shifts & Pixel Alignment**: Container max-widths (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`) with balanced vertical rhythms across all viewport breakpoints.

---

## 🚀 Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 🐙 Push to GitHub

To push this repository to your GitHub account:

```bash
# 1. Create a new repository on github.com (e.g. ultimate-land-solutions)

# 2. Link your local repo to GitHub (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/ultimate-land-solutions.git

# 3. Rename branch to main (if not already)
git branch -M main

# 4. Push all code to GitHub
git push -u origin main
```

---

## ⚡ Vercel Deployment

The project includes `vercel.json` pre-configured with SPA route rewriting rules to ensure direct URLs like `/services` and `/request-bid` load smoothly without 404s.

### Option A: Automatic Deployment via GitHub (Recommended)
1. Push your code to GitHub (as shown above).
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your **`ultimate-land-solutions`** repository.
4. Framework Preset will auto-detect as **Vite**.
5. Click **"Deploy"** — your site will be live on a fast global CDN with automated HTTPS!

### Option B: Deploy via Vercel CLI
```bash
npx vercel
```
Follow the interactive prompts to link and deploy to production (`npx vercel --prod`).

---

## 📞 Company Contact Details

- **Company Name**: Ultimate Land Solutions (Smithfield Excavation & Demolition)
- **Phone**: (910) 631-8460
- **Location**: Smithfield, NC (Serving Johnston County)
- **Operating Hours**: Monday – Saturday: 7:00 AM – 6:00 PM
- **Credentials**: Licensed & Fully Insured NC Earthmoving Professional
