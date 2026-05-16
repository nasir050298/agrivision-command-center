import { LucideIcon } from 'lucide-react';

type Props = { title: string; value: string | number; subtitle: string; icon: LucideIcon };
export function StatCard({ title, value, subtitle, icon: Icon }: Props) {
  return <div className="rounded-2xl bg-white p-5 shadow-soft border border-slate-100">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="rounded-2xl bg-emerald-50 p-3 text-agri-green"><Icon size={28}/></div>
    </div>
  </div>;
}
