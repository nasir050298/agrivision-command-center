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

## Future Improvements

The current version of AgriVision Command Center is a portfolio/demo project. In future versions, the following improvements can be added to make the system more complete, scalable, and production-ready:

- Database integration using MongoDB or PostgreSQL for persistent farm, crop, sensor, and user data
- Secure authentication with password hashing, JWT refresh tokens, and role-based access control
- Separate dashboards for Admin, Agronomist, Farmer, Field Manager, and Technician
- Real IoT device integration for soil moisture, temperature, humidity, pH, light intensity, and water-level sensors
- Live sensor data streaming with historical sensor trend analysis
- Weather API integration for rainfall, temperature, wind, humidity, and irrigation recommendations
- UAV image upload and field inspection management
- NDVI/vegetation index analysis from UAV or satellite images
- AI-based crop disease detection from uploaded leaf or field images
- Pest-risk prediction based on weather, crop type, and field condition
- Smart irrigation recommendation system based on soil moisture and weather forecast
- Fertilizer and pesticide recommendation module based on crop stage and soil condition
- Farm task management with worker assignment and progress tracking
- Crop calendar for sowing, irrigation, fertilization, pesticide spraying, and harvesting schedules
- Harvest yield prediction using historical farm and environmental data
- Inventory management with low-stock alerts for seeds, fertilizer, pesticide, and machinery
- Expense, profit, and farm financial analytics
- Field boundary mapping using GPS or map-based tools
- Real-time alerts through email, SMS, or mobile notifications
- Report export features for PDF, Excel, and CSV
- Multilingual support for farmers in different regions
- Mobile app support for field workers and farmers
- Cloud image storage for UAV images, crop photos, and inspection reports
- Admin activity logs and audit trail
- Deployment support using Docker, Nginx, and cloud hosting platforms

## Security Notice

This project is for educational, portfolio, and demonstration purposes. It is not production-ready without database integration, secure password hashing, input validation, stronger role permissions, audit logs, and deployment hardening.

## Suggested GitHub Description

A full-stack smart agriculture command center built with React, TypeScript, Express, Socket.IO, and Recharts for precision farming, crop monitoring, IoT sensors, UAV inspection, irrigation, and farm analytics.
