# Essac Mary Restaurant — Simple Web App

This is a minimal Node + Express + SQLite web app with a static frontend (HTML/CSS/JS) for a restaurant menu, cart/billing, QR pay, print bill, and monthly sales report.

Features
- Menu CRUD (create, read, update, delete)
- Click items to add to cart
- Cart shows total; clear cart and print bill
- Pay Now shows QR code (uses public QR API) and saves the order
- Monthly sales report endpoint at `/api/reports/monthly`

Quick start (Windows PowerShell):

```powershell
npm install
npm start
```

Open http://localhost:3000 in your browser.

Notes
- The app uses `restaurant.db` in the project root (SQLite). Seed menu items are added automatically on first run.
- The QR code generator is an external public API (`api.qrserver.com`). You can replace it with your payment integration.
