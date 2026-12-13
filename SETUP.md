# Running Inventra

Needs Node.js 22+ and MySQL 8.

    cd backend
    npm install
    cp .env.example .env    # set DB password, JWT_SECRET, admin login
    npm run seed
    npm run dev

In a second terminal:

    cd frontend
    npm install
    npm run dev             # http://localhost:5173

Sign in as the admin, then add: building, location, item, receive stock.

## Built so far
Login (JWT), four roles, location-level permissions, buildings, locations, items,
manager assignment, stock receiving, transfers, totals, English/Sinhala.

## Not built yet
Individual assets, suppliers, allocations/returns, adjustments and physical counts,
reports, alerts, CSV import, audit log, edit/deactivate screens, login rate limiting.
The totals row marked "—" is the whole school (for a manager, their locations only).
