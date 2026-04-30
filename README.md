# Next.js Event Management Platform

🔗 **Live Demo:** [https://event-planner-lime.vercel.app/](https://event-planner-lime.vercel.app/)

A robust, full-stack event management platform built with modern web technologies, focusing on clean system design, performance, and secure data handling. This application allows users to seamlessly authenticate, manage their own events (CRUD operations), and RSVP to public events hosted by others. 

---

## ✨ Features

* **Secure Authentication:** Passwordless login using GitHub OAuth via Auth.js (NextAuth v5).
* **Comprehensive Event Management:** Users can seamlessly create, read, update, and delete (CRUD) their own events.
* **Server-Side Validation:** Bulletproof form processing and data validation using Zod and Next.js Server Actions.
* **RSVP System:** Attendees can browse public events and confirm or update their attendance status.
* **Optimized Data Fetching:** Built-in caching strategies utilizing Next.js `updateTag` and `revalidateTag` for instantaneous UI updates ("read-your-own-writes").
* **Relational Database:** Efficient data modeling and querying using Prisma ORM.

## 🛠️ Tech Stack

* **Framework:** Next.js 15/16 (App Router)
* **Language:** TypeScript
* **Database:** PostgreSQL (Hosted on Neon)
* **ORM:** Prisma v6
* **Authentication:** Auth.js (NextAuth v5)
* **Validation:** Zod
* **Styling:** Tailwind CSS

---

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites
* Node.js (v18.17 or higher)
* npm, yarn, or pnpm
* A Neon (PostgreSQL) database URL
* A GitHub OAuth Application (Client ID & Secret)

### 1. Clone the repository
```bash
git clone https://github.com/mohamednaeemm/event-planner.git
cd event-planner
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory of the project and add the following variables. 

```env
# Database Configuration
DATABASE_URL="postgresql://[user]:[password]@[neon-hostname]/[dbname]?sslmode=require"

# Application URL (Required for Server Actions & Auth)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Authentication (Auth.js v5)
AUTH_URL="http://localhost:3000"
AUTH_SECRET="generate-a-random-32-character-string" # Run `npx auth secret` to generate

# GitHub OAuth Provider
GITHUB_ID="your_github_oauth_client_id"
GITHUB_SECRET="your_github_oauth_client_secret"
```

### 4. Setup the Database
Synchronize your Prisma schema with your Neon database to create the required tables (Users, Accounts, Sessions, Events, RSVPs).

```bash
npx prisma generate
npx prisma db push
```

### 5. Run the Development Server
Start the Next.js development server with Turbopack.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application running.

---

## 🏗️ System Design Highlights

This application heavily leverages the **Next.js App Router** paradigm to ensure optimal performance and user experience:
* **Server Actions:** All mutations (Create, Update, Delete, RSVP) are handled entirely server-side, eliminating the need for boilerplate API routes and client-side `fetch` calls.
* **Route Protection:** Authentication checks are strictly enforced on the server layer before any database queries execute.
* **Granular Caching:** Prisma queries are integrated with Next.js caching mechanics to prevent unnecessary database strain while ensuring the UI never displays stale data after a user interaction.
