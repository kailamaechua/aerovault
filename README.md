# AEROVAULT — Employee Management System

A modern blue-themed Employee Management System built with **React**, **TypeScript**, **Vite**, **Chakra UI v3**, **React Router DOM**, and **Supabase**, featuring secure authentication, role-based access control (RBAC), employee management, and database security.

## GROUP MEMBERS:

- **Althea Bacor**
- **Kaila Chua**
- **Kem Kenneth Tabacon**

## Live Deployment & Test Credentials

- **Live URL:** `https://aerovault-jrzt.onrender.com`
- **GitHub Repository:** [https://github.com/kailamaechua/aerovault](https://github.com/kailamaechua/aerovault)
- **Admin Test Account:**
  - **Email:** `admin@aerovault.com`
  - **Password:** `Admin123`
- **Staff Test Account:**
  - **Email:** `employee@aerovault.com`
  - **Password:** `Employee123`
- **Risk Assessment Plan:** See [`RISK_ASSESSMENT.md`](https://github.com/kailamaechua/aerovault/blob/main/RISK_ASSESSMENT.md)

## Key Features

- **Role-Based Access Control (RBAC):** Differentiates administrative and staff permissions across protected routes and system features, restricting access to administrative functions and sensitive employee information.
- **Secure Authentication:** Uses Supabase Authentication for login, logout, and session management, with protected routes to prevent unauthorized access.
- **Employee & User Management:** Supports managing employee records and system user accounts through Supabase database integration.
- **Database Security:** Implements Supabase Row Level Security (RLS) policies to control database access based on authenticated user permissions.
- **Form Validation & UI Design:** Provides an organized and responsive interface with a modern blue-themed design using Chakra UI v3.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **UI & Styling:** Chakra UI v3
- **Routing:** React Router DOM
- **Backend, Authentication & Database:** Supabase