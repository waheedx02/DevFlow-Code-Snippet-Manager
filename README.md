# ⚡ DevFlow — Modern Code Snippet Manager

<p align="center">
  <b>A secure, full-stack developer tool for storing, organizing, and managing code snippets in one place.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-blue?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Clerk-Authentication-6C47FF?style=flat-square&logo=clerk" alt="Clerk" />
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma" alt="Prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql" alt="PostgreSQL" />
</p>

---

## 📖 Overview

**DevFlow** is a full-stack code snippet management platform designed for developers who frequently reuse, organize, and reference code.

Users can securely authenticate, create and manage their own snippets, organize them by programming language, and quickly access or copy previously saved code through a modern developer-focused interface.

The application combines **Next.js App Router**, **Clerk authentication**, **Prisma**, and **PostgreSQL** to provide a complete full-stack experience.

---

## ✨ Key Features

### 🔐 Secure Private Snippet Vault

* Store code snippets securely under your authenticated account
* Users can access and manage their own saved snippets
* User-specific data is associated with the authenticated Clerk account

### 📊 Developer Dashboard

* Dedicated dashboard for managing snippets
* Explore the community/public snippet feed
* View your personal collection through `/dashboard/my-snippets`
* Quickly create and access individual snippets

### 💻 Multi-Language Support

DevFlow supports syntax highlighting and language categorization for a variety of programming languages and formats, including:

* JavaScript
* TypeScript
* Python
* SQL
* JSON
* YAML
* And more

### 🔑 Authentication

Authentication is powered by **Clerk**, providing:

* Sign in and sign up flows
* Google OAuth integration
* Protected application routes
* Authentication-aware user experience
* Intelligent authentication error handling and redirection

### 🌙 Developer-First UI

* Sleek dark-themed interface
* Responsive layouts
* Monospace code presentation
* Smooth transitions and interactions
* Clean developer-focused experience
* Built with Tailwind CSS

### 📋 Quick Code Access

Individual snippet pages allow users to:

* Inspect saved code
* View snippet metadata
* Copy code quickly
* Manage individual snippets

---

## 🛠️ Tech Stack

| Technology           | Purpose                                         |
| -------------------- | ----------------------------------------------- |
| ⚡ **Next.js 15**     | Full-stack React framework using the App Router |
| ⚛️ **React 19**      | Building the interactive user interface         |
| 🔷 **TypeScript**    | Type-safe application development               |
| 🎨 **Tailwind CSS**  | Responsive styling and UI design                |
| 🔐 **Clerk**         | Authentication and user management              |
| 🗄️ **PostgreSQL**   | Persistent application database                 |
| 🔺 **Prisma**        | Type-safe database ORM                          |
| 🖼️ **Lucide React** | Interface icons                                 |

---

## 🏗️ Application Architecture

DevFlow follows a modern full-stack architecture built around the Next.js App Router.

```text
┌─────────────────────────────────────┐
│             Next.js App             │
│                                     │
│   React UI • App Router • Pages     │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│          Authentication             │
│              Clerk                  │
│                                     │
│      Sign In • Sign Up • OAuth      │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│        Server-side Logic            │
│                                     │
│   Next.js Server Components / APIs  │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│              Prisma                 │
│          Type-safe ORM              │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│           PostgreSQL                │
│        Persistent Data Store        │
└─────────────────────────────────────┘
```

This architecture keeps database operations on the server while providing a responsive React-based frontend.

---

## 📁 Project Page Architecture

| Route                     | Description                                                           |
| ------------------------- | --------------------------------------------------------------------- |
| `/`                       | Landing page and application entry point                              |
| `/dashboard`              | Explore feed displaying public/community snippets                     |
| `/dashboard/my-snippets`  | Personal collection containing the user's saved snippets              |
| `/dashboard/add`          | Create a new snippet with title, description, language, and code      |
| `/dashboard/snippet/[id]` | Dynamic page for viewing, copying, and managing an individual snippet |

---

## 📂 Project Structure

```text
devflow/
│
├── app/
│   ├── dashboard/
│   │   ├── add/
│   │   ├── my-snippets/
│   │   └── snippet/
│   │       └── [id]/
│   │
│   ├── page.tsx
│   └── ...
│
├── components/
│   ├── ...
│   └── ...
│
├── lib/
│   ├── prisma.ts
│   └── ...
│
├── prisma/
│   └── schema.prisma
│
├── public/
│   └── ...
│
├── .env
├── package.json
└── ...
```

> The structure above represents the main application areas; additional files and components may vary as the project evolves.

---

## 🚀 Getting Started

Follow these steps to run DevFlow locally.

### Prerequisites

Make sure you have the following installed:

* **Node.js 18+**
* **npm**, **pnpm**, **yarn**, or **bun**
* A **PostgreSQL database**
* A **Clerk application** for authentication

### 1. Clone the Repository

```bash
git clone https://github.com/waheedx02/DevFlow.git

cd DevFlow
```

### 2. Install Dependencies

Using npm:

```bash
npm install
```

Or with your preferred package manager:

```bash
yarn install
```

```bash
pnpm install
```

```bash
bun install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root and add the required environment variables:

```env
DATABASE_URL="your_postgresql_connection_string"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"
```

> Never commit your `.env` file or expose secret credentials publicly.

### 4. Set Up the Database

Generate the Prisma client:

```bash
npx prisma generate
```

Apply the database schema:

```bash
npx prisma db push
```

### 5. Start the Development Server

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

The application will automatically reload whenever you make changes during development.

---

## 🔐 Authentication & Data Security

DevFlow uses **Clerk** for authentication and **PostgreSQL + Prisma** for persistent data storage.

The application associates snippets with authenticated users, allowing personal snippet collections to remain isolated from other users.

Sensitive credentials such as database connection strings and Clerk secret keys are stored using environment variables rather than being committed to the repository.

---

## 🧠 Key Concepts Demonstrated

This project demonstrates practical experience with:

* ⚡ **Next.js App Router**
* ⚛️ **React 19**
* 🔷 **TypeScript**
* 🔐 **Authentication & OAuth**
* 🗄️ **PostgreSQL**
* 🔺 **Prisma ORM**
* 🧩 **Server-side application logic**
* 🎨 **Tailwind CSS**
* 📱 **Responsive UI development**
* 🛡️ **User-specific data access**
* 🏗️ **Full-stack application architecture**
* 🌐 **Modern SaaS-style application development**

---

## 🎯 Project Goals

DevFlow was built to solve a simple but common developer problem: **keeping useful code snippets organized and accessible**.

Beyond its core functionality, the project serves as a practical demonstration of building a modern full-stack application with authentication, database persistence, protected user data, dynamic routing, and a polished developer-oriented interface.

---

## 🤝 Contributing

Contributions and improvements are welcome.

If you'd like to contribute:

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature/your-feature
```

3. Make your changes
4. Commit your changes

```bash
git commit -m "feat: add your feature"
```

5. Push the branch

```bash
git push origin feature/your-feature
```

6. Open a **Pull Request**

Please provide a clear description of the changes and the motivation behind them.

---

## 📄 License

This project is available for **educational and portfolio purposes**.