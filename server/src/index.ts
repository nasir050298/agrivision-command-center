import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { alerts, fields, inspections, inventory, irrigation, sensors, users, yieldTrend } from './data.js';

const PORT = Number(process.env.PORT || 5000);
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const JWT_SECRET = process.env.JWT_SECRET || 'demo_secret_change_before_production';

const app = express();
const server = createServer(app);
const io = new Server(server, { cors: { origin: CLIENT_URL, methods: ['GET', 'POST'] } });

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'AgriVision Command Center API' }));

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  const { password: _password, ...safeUser } = user;
  res.json({ token, user: safeUser });
});

app.get('/api/dashboard', (_req, res) => {
  const totalArea = fields.reduce((sum, f) => sum + f.area, 0);
  const averageHealth = Math.round(fields.reduce((sum, f) => sum + f.health, 0) / fields.length);
  const riskFields = fields.filter(f => f.status !== 'Healthy').length;
  res.json({
    stats: { totalFields: fields.length, totalArea, averageHealth, activeSensors: sensors.length, riskFields, openAlerts: alerts.length },
    fields,
    sensors,
    alerts,
    inspections,
    irrigation,
    inventory,
    yieldTrend
  });
});

app.get('/api/fields', (_req, res) => res.json(fields));
app.get('/api/sensors', (_req, res) => res.json(sensors));
app.get('/api/alerts', (_req, res) => res.json(alerts));
app.get('/api/inspections', (_req, res) => res.json(inspections));
app.get('/api/irrigation', (_req, res) => res.json(irrigation));
app.get('/api/inventory', (_req, res) => res.json(inventory));

app.post('/api/assistant', (req, res) => {
  const question = String(req.body.question || '').toLowerCase();
  let answer = 'I can help with field health, irrigation, sensors, disease alerts, inventory, and harvest planning.';
  if (question.includes('irrigation') || question.includes('water')) answer = 'Maize Ridge and Vegetable Greenhouse need attention. Maize Ridge has recommended irrigation at 20:30, while the greenhouse is marked urgent tomorrow at 07:00.';
  if (question.includes('risk') || question.includes('disease') || question.includes('pest')) answer = 'The highest risk is Vegetable Greenhouse due to high temperature. Rice Valley Plot also has medium pest-risk near the west boundary.';
  if (question.includes('health')) answer = 'Average field health is 81%. North Wheat Block is strongest at 91%, while Vegetable Greenhouse needs attention at 69%.';
  if (question.includes('inventory') || question.includes('fertilizer')) answer = 'NPK Fertilizer is low with 85 bags remaining. Other inventory items are currently sufficient.';
  res.json({ answer });
});

io.on('connection', socket => {
  console.log('Realtime client connected:', socket.id);
  socket.emit('farm-alert', alerts[0]);
});

setInterval(() => {
  io.emit('sensor-pulse', { time: new Date().toISOString(), moisture: 50 + Math.round(Math.random() * 25), temperature: 24 + Math.round(Math.random() * 10) });
}, 12000);

server.listen(PORT, () => console.log(`AgriVision API running at http://localhost:${PORT}`));
