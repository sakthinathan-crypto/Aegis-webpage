# Aegis Academy

Premium Next.js 15 website for Aegis Academy.

## Run locally

```bash
npm install
npm run dev
```

## Enrolments to Google Sheets

1. Create a Sheet with columns for timestamp, name, phone, WhatsApp, email, institution, department, year, district, program, and language.
2. Open **Extensions → Apps Script**, paste `google-apps-script/Code.gs`, then deploy it as a Web app (execute as yourself, access: anyone).
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_ENROLLMENT_ENDPOINT` to the deployment’s `/exec` URL.

Replace the placeholder phone, email, WhatsApp and map location in `app/contact/page.tsx` before launch.
