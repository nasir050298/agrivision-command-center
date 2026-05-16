import { useState } from 'react';
import { Leaf, Lock, Mail } from 'lucide-react';
import { login } from '../lib/api';

export function Login({ onLogin }: any) {
  const [email, setEmail] = useState('admin@agrivision.ai');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError('');
    try { onLogin(await login(email, password)); } catch (err: any) { setError(err.message); }
  }
  return <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-sky-50 grid place-items-center p-6">
    <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-[2rem] shadow-soft overflow-hidden border border-slate-100">
      <div className="bg-agri-deep p-10 text-white relative overflow-hidden">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/20" />
        <div className="relative z-10">
          <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center mb-8"><Leaf className="text-emerald-300" size={30}/></div>
          <h1 className="text-5xl font-extrabold leading-tight">Smart Agriculture Command Center</h1>
          <p className="mt-5 text-emerald-50 text-lg">Monitor fields, sensors, UAV inspections, irrigation, inventory, and yield forecasts in one professional dashboard.</p>
          <div className="mt-10 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-2xl font-bold">4</p><p className="text-xs">Fields</p></div>
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-2xl font-bold">5</p><p className="text-xs">Sensors</p></div>
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-2xl font-bold">24/7</p><p className="text-xs">Alerts</p></div>
          </div>
        </div>
      </div>
      <form onSubmit={submit} className="p-10">
        <h2 className="text-3xl font-bold text-slate-900">Access Farm Console</h2>
        <p className="mt-2 text-slate-500">Use the demo credentials to enter.</p>
        <label className="mt-8 block text-sm font-semibold text-slate-600">Email</label>
        <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 focus-within:border-emerald-500"><Mail size={18} className="text-slate-400"/><input className="w-full outline-none" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <label className="mt-5 block text-sm font-semibold text-slate-600">Password</label>
        <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 focus-within:border-emerald-500"><Lock size={18} className="text-slate-400"/><input type="password" className="w-full outline-none" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        {error && <p className="mt-4 text-red-600 text-sm font-semibold">{error}</p>}
        <button className="mt-8 w-full rounded-2xl bg-agri-green py-4 text-white font-bold hover:bg-emerald-700">Enter Dashboard</button>
        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          <p><b>Admin:</b> admin@agrivision.ai / password123</p>
          <p><b>Agronomist:</b> agronomist@agrivision.ai / password123</p>
          <p><b>Farmer:</b> farmer@agrivision.ai / password123</p>
        </div>
      </form>
    </div>
  </div>
}
