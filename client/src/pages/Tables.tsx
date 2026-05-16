import { useEffect, useState } from 'react';
import { apiGet } from '../lib/api';

const configs: Record<string, { path: string; columns: string[]; title: string; subtitle: string }> = {
  Fields: { path: '/fields', title: 'Field Management', subtitle: 'Crop blocks, area, health, moisture, and status', columns: ['name','crop','area','health','moisture','status','location'] },
  Sensors: { path: '/sensors', title: 'IoT Sensor Network', subtitle: 'Live sensor readings from farm devices', columns: ['field','type','value','unit','status'] },
  'UAV Inspections': { path: '/inspections', title: 'UAV Inspection Records', subtitle: 'Drone surveys and NDVI-style crop summaries', columns: ['field','date','ndvi','issue','imageCount'] },
  Irrigation: { path: '/irrigation', title: 'Irrigation Planning', subtitle: 'Water schedules, duration, and task status', columns: ['field','schedule','duration','water','status'] },
  Alerts: { path: '/alerts', title: 'Farm Alerts', subtitle: 'Disease, pest, irrigation, and sensor warnings', columns: ['title','field','severity','time'] },
  Inventory: { path: '/inventory', title: 'Farm Inventory', subtitle: 'Seeds, fertilizer, pesticide, and equipment stock', columns: ['item','category','quantity','unit','status'] }
};

export function TablePage({ page }: { page: string }) {
  const cfg = configs[page];
  const [rows, setRows] = useState<any[]>([]);
  useEffect(()=>{ apiGet<any[]>(cfg.path).then(setRows); }, [cfg.path]);
  return <div className="rounded-2xl bg-white shadow-soft border border-slate-100 overflow-hidden">
    <div className="p-6 border-b border-slate-100"><h3 className="text-xl font-bold">{cfg.title}</h3><p className="text-slate-500">{cfg.subtitle}</p></div>
    <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-emerald-50 text-agri-deep"><tr>{cfg.columns.map(c=><th key={c} className="px-5 py-4 text-left capitalize">{c}</th>)}</tr></thead><tbody>{rows.map((row, idx)=><tr key={row.id || idx} className="border-t border-slate-100 hover:bg-slate-50">{cfg.columns.map(c=><td key={c} className="px-5 py-4">{String(row[c])}{['area'].includes(c)?' ha':''}{['health','moisture'].includes(c)?'%':''}</td>)}</tr>)}</tbody></table></div>
  </div>
}
