import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { TablePage } from './pages/Tables';
import { Assistant } from './pages/Assistant';

const API_SOCKET = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
const tablePages = ['Fields','Sensors','UAV Inspections','Irrigation','Alerts','Inventory'];

export default function App() {
  const [auth, setAuth] = useState<any>(() => {
    const raw = localStorage.getItem('agrivision_auth');
    return raw ? JSON.parse(raw) : null;
  });
  const [page, setPage] = useState('Dashboard');
  const [pulse, setPulse] = useState<any>(null);

  useEffect(() => {
    if (!auth) return;
    const socket = io(API_SOCKET);
    socket.on('sensor-pulse', setPulse);
    socket.on('farm-alert', (alert) => console.log('Farm alert:', alert));
    return () => { socket.disconnect(); };
  }, [auth]);

  function onLogin(data: any) { localStorage.setItem('agrivision_auth', JSON.stringify(data)); setAuth(data); }
  function onLogout() { localStorage.removeItem('agrivision_auth'); setAuth(null); }

  if (!auth) return <Login onLogin={onLogin} />;
  return <Layout page={page} setPage={setPage} user={auth.user} onLogout={onLogout}>
    {pulse && <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-100 px-5 py-4 text-sm text-agri-deep"><b>Realtime sensor pulse:</b> Soil moisture {pulse.moisture}% • Temperature {pulse.temperature}°C</div>}
    {page === 'Dashboard' && <Dashboard />}
    {tablePages.includes(page) && <TablePage page={page} />}
    {page === 'AI Assistant' && <Assistant />}
  </Layout>;
}
