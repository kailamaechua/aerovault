# AEROVAULT

A modern Employee Management System built with **React**, **TypeScript**, **Vite**, **Chakra UI v3**, **React Router DOM**, and **Supabase**. AEROVAULT provides a centralized platform for managing employee records, user accounts, and access permissions through a secure and responsive interface.

## Live Deployment & Repository

- **Live URL:** `Add your deployed application URL here`
- **GitHub Repository:** [https://github.com/kailamaechua/aerovault](https://github.com/kailamaechua/aerovault)
- **Risk Assessment Plan:** See [RISK_ASSESSMENT.md](./RISK_ASSESSMENT.md).

### Test Credentials

**Admin Test Account:**
- **Email:** `kailamaechua12@gmail.com`
- **Password:** `Admin123`

**User Test Account:**
- **Email:** `bacoralthea@gmail.com`
- **Password:** `ADMIN123`

## Key Features

- **User Authentication:** Provides secure login and logout functionality using Supabase Authentication.
- **Protected Routes:** Restricts access to authenticated users and redirects unauthorized visitors to the login page.
- **Role-Based Access Control (RBAC):** Separates administrative and staff permissions to control access to system features and employee information.
- **Employee Management:** Provides functionality for managing employee records through the Supabase database.
- **User Management:** Allows authorized administrators to manage system user accounts and access permissions.
- **Database Integration:** Uses Supabase for authentication, data storage, and database security through Row Level Security (RLS).
- **Responsive User Interface:** Features a modern blue-themed design built with Chakra UI for a clean and user-friendly experience.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **UI & Styling:** Chakra UI v3
- **Routing:** React Router DOM
- **Backend, Authentication & Database:** Supabase
- **Development Tools:** Visual Studio Code, Git, GitHub

## Environment Variables

Create a `.env.local` file in the root directory of the project and configure the following environment variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your actual Supabase project credentials.

**Important:** Never upload your `.env.local` file or expose your private credentials in a public repository.

## Installation & Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/kailamaechua/aerovault.git
   ```

2. Navigate to the project directory:

   ```bash
   cd aerovault
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Configure your `.env.local` file with your Supabase credentials.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in your terminal.

## Build for Production

To create a production build, run:

```bash
npm run build
```

The generated production files will be available in the `dist` directory.

## Deployment

For deployment using Render as a Static Site:

- **Service Type:** Static Site
- **Branch:** `main`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

Configure the required environment variables in the Render dashboard:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### SPA Rewrite Rule

Configure a rewrite rule to support React Router client-side navigation:

- **Source:** `/*`
- **Destination:** `/index.html`
- **Action:** Rewrite

## Project Purpose

AEROVAULT aims to simplify employee information management by providing an organized, accessible, and secure platform. Through authentication, role-based permissions, and database integration, the system helps authorized users manage employee information efficiently.