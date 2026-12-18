# Dashboard — ITTS / น้องไอติม

## Purpose
The authenticated `/dashboard` route is the operational overview for the ITTS AI Voice Assistant and its call-handling workflow.

## Page composition
- Greeting and current date, with manual refresh for live backend data and a shortcut to the processing pipeline.
- ITTS matcha-green hero area with mascot branding, a short service summary, remaining monthly voice minutes, and shortcuts to AI Agent settings and CRM customers.
- Daily KPI cards: total calls, new customers, existing customers, failed follow-ups, and customer records in CRM.
- Call analytics: calls during/outside business hours (using workspace schedule preferences) and the seven-day call trend.
- Call history with today/all range, keyword and phone search, customer/status filters, CSV export, and call-detail modal.
- Call detail retains transcript, Thai/English summary selection, CRM message preview, copy, retry LINE push, and callback actions.

## Data and ownership
- UI and calculations: `app/(app)/dashboard/page.jsx`.
- Shared visual tokens and dashboard-scoped responsive styles: `styles/app.css`.
- Call/customer data, manual reload, Supabase Realtime updates, and retry push: `lib/store.jsx`.
- Workspace business-hour and low-minute preferences: `lib/workspace.js`.
- The manual refresh action is disabled in demo mode because demo data is local/static.

## Design direction
Use the ITTS matcha-green and soft-white palette, rounded glass-like surfaces, restrained green gradients, clear information hierarchy, responsive KPI cards, and accessible focus states. Keep the global sidebar and authenticated route layout unchanged.

## Verification
- Production build: passed on 2026-12-18.
- `git diff --check`: passed on 2026-12-18.
- Browser screenshot review: not performed; the available screenshot at the time of redesign showed the login page, not the dashboard.
