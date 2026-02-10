# Project Plan: Loan Management System (Static Prototype)

## Overview
A static prototype for a small loan giving company application. The app helps manage loans, clients, payments, and owner revenue sharing.

## Target Audience
- **Small Loan Company Owners**: To track earnings, bank balances, owner splits.
- **Managers**: To manage client records and payments.

## Core Features
1.  **Dashboard**:
    -   Key Metrics: Total Earnings, Total Bank Account Amount.
    -   Owner Revenue Split (3 owners).
    -   Recent Activity / Quick Stats.
2.  **Client Management**:
    -   Data Grid: List of clients with loan details.
        -   Fields: Name, Contact Info, Loan Amount, % Paid, Target Receivable Amount.
    -   Add New Client button.
3.  **Client Details View**:
    -   User Profile (Name, Contact, Photo/Avatar).
    -   Payment Timeline: Visual progress of payments.
    -   Transaction History: List of recent payments.
    -   Form: Add received payment amount.

## Tech Stack
-   **Framework**: Next.js 14 (App Router)
-   **Styling**: Tailwind CSS (v4)
-   **Component Library**: Custom built with Radix UI primitives (if needed) or pure Tailwind.
-   **Icons**: Lucide React
-   **Animations**: Framer Motion

## Design System
-   **Theme**: Modern, clean, professional.
    -   Colors:
        -   Primary: Slate (900/800/700) - For dark mode / professional feel.
        -   Accent: Emerald (500/600) for success/money.
        -   Secondary Accent: Indigo (500) for UI elements.
        -   Background: Neutral/Zinc (50/100) for light mode, Zinc (900/950) for dark mode.
    -   Typography: Inter or Geist Sans.
    -   Spacing: Spacious layouts, card-based design with soft shadows.

## Component Structure

### Basic Components
-   `Button`: Primary, Secondary variants.
-   `Card`: Container for widgets.
-   `Input`: Text inputs, Number inputs.
-   `Table/Grid`: For client list.
-   `ProgressBar`: Visual indicator of loan repayment.
-   `Timeline`: Vertical or horizontal repayment history.
-   `Badge`: Status indicators (Active, Paid Off, Late).

### Layout
-   `Sidebar`: Navigation (Dashboard, Clients, Reports, Settings).
-   `Header`: User profile, Notifications, Page Title.

## Pages
1.  `/` (Dashboard) -> Redirects to `/dashboard` or is the dashboard.
2.  `/dashboard`: Charts and Stats.
3.  `/clients`: Data Grid of all clients.
4.  `/clients/[id]`: Detailed view of a specific client with payment form.

## Next Steps
1.  **Setup UI System**: Create `components/ui` folder and add base components.
2.  **Layout Implementation**: Create the app shell (Sidebar/Header).
3.  **Dashboard Page**: Implement hardcoded data for dashboard.
4.  **Clients Page**: Implement mock data grid.
5.  **Client Details**: Implement dynamic route page with timeline.
