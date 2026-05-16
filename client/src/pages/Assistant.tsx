import { useState } from 'react';
import { Bot, Send } from 'lucide-react';
import { askAssistant } from '../lib/api';

export function Assistant() {
  const [question, setQuestion] = useState('Which field needs irrigation?');
  const [messages, setMessages] = useState<any[]>([{ from: 'ai', text: 'Hello! I am your AI farm assistant. Ask me about irrigation, crop health, sensors, inventory, or risk alerts.' }]);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); if (!question.trim()) return;
    const q = question; setQuestion(''); setMessages(m=>[...m,{from:'user',text:q}]);
    const res = await askAssistant(q); setMessages(m=>[...m,{from:'ai',text:res.answer}]);
  }
  return <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
    <div className="rounded-2xl bg-white shadow-soft border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3"><div className="rounded-2xl bg-emerald-50 p-3 text-agri-green"><Bot/></div><div><h3 className="text-xl font-bold">AI Farm Assistant</h3><p className="text-slate-500">Decision support for field operation</p></div></div>
      <div className="h-[520px] p-6 overflow-y-auto space-y-4 bg-slate-50/50">{messages.map((m,idx)=><div key={idx} className={`flex ${m.from==='user'?'justify-end':'justify-start'}`}><div className={`max-w-[75%] rounded-2xl px-5 py-3 ${m.from==='user'?'bg-agri-green text-white':'bg-white border border-slate-100 text-slate-700'}`}>{m.text}</div></div>)}</div>
      <form onSubmit={submit} className="p-4 flex gap-3 border-t border-slate-100"><input className="flex-1 rounded-2xl border border-slate-200 px-4 outline-none focus:border-emerald-500" value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about irrigation, disease risk, inventory..."/><button className="rounded-2xl bg-agri-green px-5 text-white"><Send size={18}/></button></form>
    </div>
    <div className="rounded-2xl bg-agri-deep p-6 text-white shadow-soft"><h3 className="text-xl font-bold">Example Questions</h3><div className="mt-5 space-y-3 text-sm">{['Which field has the lowest health?', 'What is the irrigation plan?', 'Any disease or pest risk?', 'What inventory is low?', 'How is crop health today?'].map(q=><button key={q} onClick={()=>setQuestion(q)} className="w-full text-left rounded-xl bg-white/10 p-3 hover:bg-white/20">{q}</button>)}</div></div>
  </div>
}
