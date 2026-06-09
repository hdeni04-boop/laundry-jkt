# laundry-jkt

laundry-jkt is a planning repository for a laundry management ecosystem that includes customer ordering, cashier/POS, driver logistics, and owner analytics.

## Project Overview

This repository describes an end-to-end laundry solution for small and medium laundry businesses. The system is intended to support:

- Customer mobile ordering and service tracking.
- Cashier order intake and invoice management.
- Driver pickup/delivery coordination.
- Owner reporting and master data management.

## Architecture

- **Frontend:** Mobile app built with React Native or Flutter; Web dashboard built with React/Vue.
- **Backend:** Supabase/Firebase for fast prototyping, or a custom Node.js/Python backend with PostgreSQL/MongoDB.
- **Database:** Relational schema for users, services, orders, and order status logs.
- **Deployment:** Vercel/Netlify for web hosting, Docker/VPS for custom deployments.

## Core Features

- Customer registration, service selection, and pickup/dropoff requests.
- Order tracking with status updates from received to delivery.
- Cashier POS for transaction entry, price calculation, and print-ready invoicing.
- Driver task lists, navigation support, and proof-of-delivery capture.
- Owner dashboard for revenue, order trends, and employee management.

## Suggested Supabase / Database Setup

Create a Supabase project and run SQL migrations to build these tables:

- `users` (customer, cashier, driver, admin)
- `services` (wash, dry clean, ironing, package pricing)
- `orders` (transaction details, weight, price, status)
- `order_status_logs` (order history and status changes)

### Recommended schema

- `users`: `id`, `name`, `email`, `phone`, `role`
- `services`: `id`, `name`, `price_per_kg`, `price_per_unit`, `estimated_hours`
- `orders`: `id`, `customer_id`, `cashier_id`, `driver_id`, `total_weight`, `total_price`, `payment_status`, `current_status`
- `order_status_logs`: `id`, `order_id`, `status`, `updated_at`, `updated_by`

## Environment Variables

Use `.env` files in each app folder.

### Web dashboard (`/web-admin/.env`)

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Mobile app (`/mobile-app/.env`)

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

## Running the apps

### Backend Service

A simple Node.js + Express scaffold is available in `/backend`.

```bash
cd backend
npm install
npm run dev
```

The backend listens on `http://localhost:4000` by default and exposes:
- `GET /health`
- `GET /users`
- `POST /users`
- `GET /orders`
- `POST /orders`

### Web Dashboard

```bash
cd web-admin
npm install
npm run dev
```

Open the dashboard at `http://localhost:5173`.

### Mobile App

This repository includes an Expo-based React Native starter app in `/mobile-app`.

```bash
cd mobile-app
npm install
npm run start
```

Then open the project in Expo Go, or run on emulator/device with:

```bash
npm run android
# or
npm run ios
```

## Supabase setup

For the web dashboard, copy `/web-admin/.env.example` to `/web-admin/.env` and replace the values with your Supabase project URL and anon key.

For the Expo mobile app, update the `extra.supabaseUrl` and `extra.supabaseAnonKey` values in `/mobile-app/app.json`.

## License

This project is licensed under the MIT License.
