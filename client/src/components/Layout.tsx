import { BarChart3, Bot, Droplets, Gauge, Leaf, Package, Plane, RadioTower, Sprout, Tractor, Wheat } from 'lucide-react';

const nav = [
  ['Dashboard', BarChart3], ['Fields', Wheat], ['Sensors', RadioTower], ['UAV Inspections', Plane],
  ['Irrigation', Droplets], ['Alerts', Gauge], ['Inventory', Package], ['AI Assistant', Bot]
] as const;

export function Layout({ children, page, setPage, user, onLogout }: any) {
  return <div className="min-h-screen bg-agri-cream">
    <aside className="fixed left-0 top-0 h-full w-72 bg-agri-deep text-white p-5">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center"><Sprout className="text-emerald-300" /></div>
        <div><h1 className="text-xl font-bold">AgriVision</h1><p className="text-xs text-emerald-100">Smart Agriculture Center</p></div>
      </div>
      <nav className="space-y-2">
        {nav.map(([name, Icon]) => <button key={name} onClick={() => setPage(name)} className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${page===name?'bg-white text-agri-deep shadow':'text-emerald-50 hover:bg-white/10'}`}>
          <Icon size={18}/>{name}
        </button>)}
      </nav>
      <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/10 p-4">
        <div className="flex items-center gap-3"><Tractor className="text-emerald-300"/><div><p className="font-semibold">{user?.name}</p><p className="text-xs text-emerald-100">{user?.role}</p></div></div>
        <button onClick={onLogout} className="mt-4 w-full rounded-xl bg-white/10 py-2 text-sm font-semibold hover:bg-white/20">Logout</button>
      </div>
    </aside>
    <main className="ml-72 min-h-screen">
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200 px-8 py-5 flex items-center justify-between">
        <div><h2 className="text-2xl font-bold text-slate-900">{page}</h2><p className="text-sm text-slate-500">Precision farming, realtime crop monitoring, and decision support</p></div>
        <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-agri-green flex items-center gap-2"><Leaf size={16}/>Live Farm Mode</div>
      </header>
      <section className="p-8">{children}</section>
    </main>
  </div>
}
