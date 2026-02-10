# Loan Management System Prototype

This is a static prototype for a Loan Management System built with Next.js 14, Tailwind CSS, and Lucide React.

## Features

- **Dashboard**: Overview of financial metrics (Total Revenue, Bank Balance, Active Loans, Total Clients).
- **Owner Revenue Split**: Visual breakdown of revenue distribution among 3 owners.
- **Client Management**: List of clients with loan status, paid percentage, and target receivable amount.
- **Client Details**: Detailed view for each client including profile, loan progress, and payment history timeline.
- **Payment Recording**: Interface to record new payments (mock functionality).

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Utils**: `clsx`, `tailwind-merge` for class management.

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open Browser**:
    Visit [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components (`ui/`) and layout components (`Sidebar`, `Header`).
- `lib/`: Utility functions.
- `public/`: Static assets.

## Notes

- This is a static prototype with mock data.
- The "Add Client" and "Record Payment" features are visual interfaces only; data reset on refresh.
# Load-Managment
