import { useEffect, useState } from 'react';
import { Activity, AlertTriangle, Droplets, Map, RadioTower, Sprout } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar } from 'recharts';
import { apiGet } from '../lib/api';
import { StatCard } from '../components/StatCard';

export function Dashboard() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { apiGet('/dashboard').then(setData); }, []);
  if (!data) return <p>Loading dashboard...</p>;
  return <div className="space-y-6">
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-6">
      <StatCard title="Total Fields" value={data.stats.totalFields} subtitle="Monitored crop blocks" icon={Map}/>
      <StatCard title="Total Area" value={`${data.stats.totalArea} ha`} subtitle="Under management" icon={Sprout}/>
      <StatCard title="Avg. Health" value={`${data.stats.averageHealth}%`} subtitle="Crop condition" icon={Activity}/>
      <StatCard title="Sensors" value={data.stats.activeSensors} subtitle="Active IoT devices" icon={RadioTower}/>
      <StatCard title="Risk Fields" value={data.stats.riskFields} subtitle="Need attention" icon={AlertTriangle}/>
      <StatCard title="Water Plans" value={data.irrigation.length} subtitle="Irrigation tasks" icon={Droplets}/>
    </div>
    <div className="grid gap-6 xl:grid-cols-3">
      <div className="xl:col-span-2 rounded-2xl bg-white p-6 shadow-soft border border-slate-100">
        <h3 className="text-lg font-bold">Yield and Water Trend</h3>
        <p className="text-sm text-slate-500 mb-4">Monthly productivity and water usage index</p>
        <div className="h-80"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data.yieldTrend}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="month"/><YAxis/><Tooltip/><Area type="monotone" dataKey="yield" stroke="#15803D" fill="#BBF7D0"/><Area type="monotone" dataKey="water" stroke="#0EA5E9" fill="#BAE6FD"/></AreaChart></ResponsiveContainer></div>
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-soft border border-slate-100">
        <h3 className="text-lg font-bold">Field Health</h3>
        <p className="text-sm text-slate-500 mb-4">Health score by field</p>
        <div className="h-80"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.fields}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="crop"/><YAxis/><Tooltip/><Bar dataKey="health" fill="#10B981" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div>
      </div>
    </div>
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title="Critical Alerts" rows={data.alerts.map((a:any)=>[a.title, a.field, a.severity, a.time])}/>
      <Panel title="Irrigation Queue" rows={data.irrigation.map((i:any)=>[i.field, i.schedule, i.duration, i.status])}/>
    </div>
  </div>
}

function Panel({ title, rows }: any) {
  return <div className="rounded-2xl bg-white p-6 shadow-soft border border-slate-100"><h3 className="text-lg font-bold mb-4">{title}</h3><div className="space-y-3">{rows.map((r:any[], idx:number)=><div key={idx} className="rounded-xl border border-slate-100 p-4 flex items-center justify-between gap-3"><div><p className="font-semibold">{r[0]}</p><p className="text-sm text-slate-500">{r[1]} • {r[2]}</p></div><span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">{r[3]}</span></div>)}</div></div>
}
