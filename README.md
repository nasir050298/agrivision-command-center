# AgriVision Command Center

A full-stack **Smart Agriculture Command Center** for precision farming, crop monitoring, UAV field inspection, IoT sensor tracking, irrigation planning, and farm analytics.

## Features

- Role-based demo login for Admin, Agronomist, and Farmer
- Farm overview dashboard with live KPIs
- Field management and crop health monitoring
- IoT sensor dashboard for soil moisture, temperature, humidity, and pH
- UAV inspection records and NDVI-style crop index summaries
- Irrigation schedule and water usage tracking
- Disease alerts and pest-risk notifications
- Inventory for seeds, fertilizer, pesticide, and machinery
- Harvest forecast and yield estimation
- Realtime alerts using Socket.IO
- AI farm assistant demo
- Professional green/teal dashboard UI

## Tech Stack

Frontend:
- React
- Vite
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React
- Socket.IO Client

Backend:
- Node.js
- Express
- TypeScript
- Socket.IO
- JWT demo authentication
- In-memory demo data

## Demo Login

Admin:

```txt
Email: admin@agrivision.ai
Password: password123
```

Agronomist:

```txt
Email: agronomist@agrivision.ai
Password: password123
```

Farmer:

```txt
Email: farmer@agrivision.ai
Password: password123
```

## Run Locally

```bash
npm run install:all
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

## Security Notice

This project is for educational, portfolio, and demonstration purposes. It is not production-ready without database integration, secure password hashing, input validation, stronger role permissions, audit logs, and deployment hardening.

## Suggested GitHub Description

A full-stack smart agriculture command center built with React, TypeScript, Express, Socket.IO, and Recharts for precision farming, crop monitoring, IoT sensors, UAV inspection, irrigation, and farm analytics.
