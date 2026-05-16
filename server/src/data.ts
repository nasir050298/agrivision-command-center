export const users = [
  { id: 'u1', name: 'Admin User', email: 'admin@agrivision.ai', password: 'password123', role: 'Admin' },
  { id: 'u2', name: 'Dr. Meera Rahman', email: 'agronomist@agrivision.ai', password: 'password123', role: 'Agronomist' },
  { id: 'u3', name: 'Farmer Karim', email: 'farmer@agrivision.ai', password: 'password123', role: 'Farmer' }
];

export const fields = [
  { id: 'f1', name: 'North Wheat Block', crop: 'Wheat', area: 42, health: 91, moisture: 63, status: 'Healthy', location: 'Zone A' },
  { id: 'f2', name: 'Rice Valley Plot', crop: 'Rice', area: 28, health: 78, moisture: 71, status: 'Watch', location: 'Zone B' },
  { id: 'f3', name: 'Maize Ridge', crop: 'Maize', area: 35, health: 84, moisture: 55, status: 'Healthy', location: 'Zone C' },
  { id: 'f4', name: 'Vegetable Greenhouse', crop: 'Tomato', area: 8, health: 69, moisture: 48, status: 'Risk', location: 'Greenhouse 2' }
];

export const sensors = [
  { id: 's1', field: 'North Wheat Block', type: 'Soil Moisture', value: 63, unit: '%', status: 'Normal' },
  { id: 's2', field: 'Rice Valley Plot', type: 'Water Level', value: 18, unit: 'cm', status: 'Normal' },
  { id: 's3', field: 'Maize Ridge', type: 'Soil pH', value: 6.4, unit: 'pH', status: 'Normal' },
  { id: 's4', field: 'Vegetable Greenhouse', type: 'Temperature', value: 34, unit: '°C', status: 'High' },
  { id: 's5', field: 'North Wheat Block', type: 'Humidity', value: 67, unit: '%', status: 'Normal' }
];

export const alerts = [
  { id: 'a1', title: 'High temperature detected', field: 'Vegetable Greenhouse', severity: 'High', time: '10 min ago' },
  { id: 'a2', title: 'Irrigation recommended', field: 'Maize Ridge', severity: 'Medium', time: '35 min ago' },
  { id: 'a3', title: 'Pest risk increasing', field: 'Rice Valley Plot', severity: 'Medium', time: '1 hour ago' },
  { id: 'a4', title: 'Drone survey completed', field: 'North Wheat Block', severity: 'Info', time: '2 hours ago' }
];

export const inspections = [
  { id: 'i1', field: 'North Wheat Block', date: '2026-05-15', ndvi: 0.82, issue: 'No visible lodging or disease', imageCount: 218 },
  { id: 'i2', field: 'Rice Valley Plot', date: '2026-05-14', ndvi: 0.71, issue: 'Possible pest stress near west boundary', imageCount: 184 },
  { id: 'i3', field: 'Maize Ridge', date: '2026-05-13', ndvi: 0.76, issue: 'Water stress in southern strip', imageCount: 165 }
];

export const irrigation = [
  { id: 'ir1', field: 'North Wheat Block', schedule: 'Today 18:00', duration: '45 min', water: 12000, status: 'Scheduled' },
  { id: 'ir2', field: 'Maize Ridge', schedule: 'Today 20:30', duration: '35 min', water: 7600, status: 'Recommended' },
  { id: 'ir3', field: 'Vegetable Greenhouse', schedule: 'Tomorrow 07:00', duration: '20 min', water: 1800, status: 'Urgent' }
];

export const inventory = [
  { id: 'inv1', item: 'Wheat Seed', category: 'Seed', quantity: 420, unit: 'kg', status: 'Good' },
  { id: 'inv2', item: 'NPK Fertilizer', category: 'Fertilizer', quantity: 85, unit: 'bags', status: 'Low' },
  { id: 'inv3', item: 'Organic Pesticide', category: 'Pesticide', quantity: 32, unit: 'liters', status: 'Good' },
  { id: 'inv4', item: 'Drone Batteries', category: 'Equipment', quantity: 6, unit: 'pcs', status: 'Good' }
];

export const yieldTrend = [
  { month: 'Jan', yield: 18, water: 41 },
  { month: 'Feb', yield: 22, water: 44 },
  { month: 'Mar', yield: 28, water: 48 },
  { month: 'Apr', yield: 34, water: 51 },
  { month: 'May', yield: 39, water: 55 },
  { month: 'Jun', yield: 45, water: 57 }
];
