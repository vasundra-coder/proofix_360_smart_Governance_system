# PROOFIX 360

## Run
1. Install Node.js 22.13 or newer.
2. In this folder: `node server.js`
3. Open http://localhost:3000

Test: `node test.js`. Reset demo data: delete the `data` folder.
Real AI photo comparison (optional): set the `ANTHROPIC_API_KEY` environment variable (`AI_MODEL` changes the model).

## Demo accounts (password `Demo@1234`)
citizen@demo.in, admin@demo.in, reviewer@demo.in, ward@demo.in, works@demo.in, water@demo.in, power@demo.in, clean@demo.in
All seed records are DEMONSTRATION DATA (coordinates and photos are placeholders).

## Demo script
1. Citizen submits a road complaint with a photo.
2. works@ accepts, starts work, uploads an AFTER photo.
3. reviewer@ compares the photos and approves or rejects.
4. citizen@ rates and closes, or reopens.
5. admin@ shows the dashboard, map and CSV export.

## Not built yet
Next.js/PostgreSQL/Prisma stack (this uses Node + SQLite), super admin and user management, editable SLA settings (edit `SLA` in server.js), ON HOLD/REJECTED statuses, manual reassignment, image-similarity duplicates, AI chat assistant, ward boundaries, date filter, trend charts, accountability score, PDF reports.
Classification is keyword rules, not AI.

## Deployment
Use a host with a persistent disk for `data/`, serve behind HTTPS (add `Secure` to the cookie), and change or remove the demo accounts.
