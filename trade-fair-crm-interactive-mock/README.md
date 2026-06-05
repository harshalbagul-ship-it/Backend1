# INI Farms Trade Fair CRM - Interactive Mock

This is the interactive front-end mock for the Trade Fair CRM.

## Current stage
- Static approved screens converted into one connected browser app.
- Internal tabs and buttons now work with local sample data.
- Customer names open Customer Profile.
- Add Note can save a mock note linked to customer.
- Follow-up creation is simulated.
- Scan / visiting card linking is simulated.
- Head dashboard filters, Admin tabs, Allocation tabs work.

## Not connected yet
- Supabase database
- Google login / role routing
- Supabase Storage file upload
- Gmail draft creation
- Google Calendar sync
- OCR / AI extraction

## Run

```bash
npm install
npm run dev
```

Open the forwarded port, usually `5173`.

## Upload to GitHub correctly
Upload these extracted files directly at repo root:

- README.md
- index.html
- package.json
- manifest.webmanifest
- src/
- docs/
- assets/
- supabase/

Do not upload the outer folder or ZIP file.
