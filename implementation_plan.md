# Finance Tracking App (Proto-Android Web Version) - Implementation Plan

## Overview
We will build a high-fidelity **Next.js** web application that functions as a functional prototype for the Android Finance Tracker. 

Since this is a web environment, we cannot access native Android APIs (like `READ_SMS`). Instead, we will:
1.  **Simulate SMS Permissions & Parsing**: A "Demo Mode" where the app simulates receiving transaction SMSs to demonstrate the parsing logic.
2.  **Focus on "Radical" UI/UX**: Implement the requested "Black/Neutral", "Minimal", "Classy" aesthetic using Tailwind CSS and Framer Motion.
3.  **Real Backend Logic**: Use Next.js API routes to handle the "Backend" logic (data processing, credit scoring algorithms).

## Tech Stack
-   **Framework**: Next.js 14+ (App Router)
-   **Styling**: Tailwind CSS (Custom "Onyx & Bone" palette)
-   **Animations**: Framer Motion (for "Dynamic" feel without emojis)
-   **Charts**: Recharts (for "Real math/Real charts")
-   **Fonts**: Inter or Outfit (Google Fonts)
-   **Icons**: Lucide React (Minimalist)

## Functional Requirements
1.  **Onboarding**:
    *   Simulated "SMS Permission" request dialog.
    *   Dark, sleek introduction.
2.  **Dashboard**:
    *   Real-time balance updates (based on parsed SMS).
    *   Interactive Expense Log.
3.  **Features**:
    *   **Behavioral Insights**: Analysis of spending habits (e.g., "70% of spend is post-10 PM").
    *   **Credit Scoring**: A calculated score based on simulated repayment history.
    *   **Subscription Optimization**: Identifying recurring patterns in the "SMS" logs.
    *   **Financial Coaching**: Text-based, strict financial advice (no motivational fluff).

## Design System ("The Radical Vibe")
-   **Colors**:
    *   `Bg`: #050505 (Almost Black)
    *   `Surface`: #121212 (Dark Grey)
    *   `Accent`: #FFFFFF (Stark White) / #404040 (Neutral Grey)
    *   *No colored buttons like Blue/Green unless critical status.*
-   **Typography**: Uppercase headers, monospace numbers for financial data.

## Step-by-Step Plan
1.  **Initialize Project**: Setup Next.js with Tailwind.
2.  **Design System**: Configure `tailwind.config.ts` with the custom palette and fonts.
3.  **Core Components**: Build `TransactionCard`, `ChartWidget`, `PermissionModal`.
4.  **Backend Logic (API)**: Create an endpoint `/api/parse-sms` that takes raw text and returns structured transaction data.
5.  **Main Pages**:
    *   `Home` (Dashboard)
    *   `Insights` (Charts)
    *   `Coaching` (Strategy)
6.  **Interactivity**: Add logic to simulate incoming SMS messages triggers.

Let's begin.
