# Ezeikeoha Ndefo Family Management System

> **United in Heritage. Stronger Together. Building a Lasting Legacy.**

A modern, responsive, and premium web application for the **Ezeikeoha Ndefo Family Management System**, designed with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and PostgreSQL via Prisma ORM.

---

## 🌟 Key Features

### 🏛️ African Heritage Aesthetics & Design System
- **Brand Identity**: Royal Deep Forest Green (`#17352C`), Dark Green (`#102820`), and Gold (`#C6A15B`, `#D8B66B`) accents over soft warm sand background (`#F8F5ED`).
- **Typography**: Playfair Display for dignified headings and Inter for crisp, accessible body text.
- **Custom Visual Assets**: High-resolution vector family crest, ancestral lineage scroll, tree of kinship, and constituent branch emblems.

### 🌐 Public Landing Page & Modular Sections
1. **Sticky Navigation Bar**: Smooth scrolling, mobile drawer menu, family crest monogram, and direct access to administrative login.
2. **Hero Section**: 
   - Eyebrow: `UNITED BY HERITAGE. STRENGTHENED BY FAMILY.`
   - Main heading: `Ezeikeoha Ndefo Family`
   - High-fidelity visual representing extended family reunion, easily replaceable with authentic family photography.
3. **About Our Family (Who We Are)**: Emphasizing unity, respect, cooperation, and collective responsibility.
4. **Our Family Branches**: Modular showcase of the four constituent branches (Branch A, Branch B, Branch C, Branch D) prepared for dynamic database integration.
5. **The Values That Unite Us**: Four guiding pillars: Unity, Heritage, Mutual Support, and Legacy with Lucide icons and subtle motion transitions.
6. **Family Events & Gatherings**: Curated public calendar for annual convocations, cultural festivals, and youth summits.
7. **Family Announcements**: Official dispatches, educational grants, and public resolutions.
8. **Family Heritage**: Preserving ancestral chronicles, oral traditions, and sacred genealogy documentation.
9. **Stay Connected (Contact & Secretariat)**: Interactive contact form with client and server-side **Zod** validation, connected to Next.js Server Actions with transparent demonstration vs. production PostgreSQL feedback.
10. **Footer**: Official contact information, quick links, branch shortcuts, administrative access, and copyright declaration.

### 📑 Dedicated Subpages
- `/about`: Detailed family creed, pillars, and history.
- `/family-branches`: In-depth breakdown of all four constituent branches with anchor tags.
- `/events`: Comprehensive public calendar and latest official dispatches.
- `/history`: Historical chronicles, ancestral timeline, and archive submission gateway.
- `/contact`: Dedicated secretariat correspondence page with location and office hours.
- `/login`: Secure Administrator Portal gateway prepared for Phase 2 Role-Based Access Control (RBAC).

### 🗄️ Database Architecture (PostgreSQL & Prisma ORM)
The database layer is designed for modular scalability. Current Phase 1 models are fully implemented with zero broken references:
- `ContactInquiry`: For incoming correspondence and ticket tracking.
- `FamilyBranch`: Constituent branch records.
- `Event`: Public-sanctioned events and gatherings.
- `Announcement`: Official news and communiqués.
- `Role` & `AdminUser`: Structured for Phase 2 RBAC (`SUPER_ADMIN`, `BRANCH_ADMIN`, `SECRETARIAT_ADMIN`).
- Architectural foundation documented for future modules: `FamilyMember`, `FamilyRelationship`, `Meeting`, `ContributionDrive`, `ContributionAssignment`, `Payment`, and `AuditLog`.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Server Components & Server Actions)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict typing)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Validation**: [Zod](https://zod.dev/)
- **ORM & Database**: [Prisma ORM](https://www.prisma.io/) with [PostgreSQL](https://www.postgresql.org/)

---

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.17.0 or later; Node v20/v24 recommended)
- `npm` or `pnpm`
- (Optional) A running PostgreSQL instance (or cloud PostgreSQL such as Neon, Supabase PostgreSQL, or AWS RDS)

### 1. Clone & Install Dependencies

```bash
git clone <repository-url>
cd ndefo
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Set your PostgreSQL connection string in `.env`:

```env
DATABASE_URL="postgresql://ndefo_admin:secure_password_here@localhost:5432/ndefo_family_db?schema=public"
NEXT_PUBLIC_APP_NAME="Ezeikeoha Ndefo Family"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

> **Note**: Even if you do not have a live PostgreSQL database running locally yet, the application gracefully handles data queries using built-in demonstration fallbacks and clearly indicates demonstration status upon form submission.

### 3. Generate Prisma Client

```bash
npx prisma generate
```

*(When connecting to a live PostgreSQL instance for the first time, run `npx prisma db push` to synchronize tables).*

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Production Build

To verify and run a production build:

```bash
npm run build
npm run start
```

---

## 🔒 Security & Privacy

- **Data Privacy**: No confidential member records, financial accounting, or private meeting minutes are exposed on the public website.
- **Input Validation**: All form submissions undergo dual validation using Zod schemas on both client and server.
- **Truthful Feedback**: Contact submissions transparently notify users whether a message was saved to live PostgreSQL or validated in demonstration mode.

---

## 📜 Copyright

© 2026 Ezeikeoha Ndefo Family. All rights reserved.  
*United in Heritage. Stronger Together. Building a Lasting Legacy.*
