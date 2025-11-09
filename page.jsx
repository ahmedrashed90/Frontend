"use client";
import { useEffect, useState } from "react";
const base = process.env.NEXT_PUBLIC_API_BASE;

function ConnectAccounts(){
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-extrabold mb-2" style={{color:'var(--brown)'}}>ربط القنوات</h1>
      <p className="text-gray-600 mb-6">اربط حسابات المنصات لاستقبال الـLeads مباشرةً عبر OAuth الرسمي.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <a href={`${base}/auth/meta`} className="rounded-2xl border p-5 bg-white hover:shadow">Meta (Facebook)</a>
        <a href={`${base}/auth/tiktok`} className="rounded-2xl border p-5 bg-white hover:shadow">TikTok</a>
        <a href={`${base}/auth/snap`} className="rounded-2xl border p-5 bg-white hover:shadow">Snapchat</a>
      </div>
    </div>
  );
}

function LeadsTable(){
  const [rows, setRows] = useState([]);
  const [platform, setPlatform] = useState("");
  const [q, setQ] = useState("");

  const load = async () => {
    const url = new URL(`${base}/api/leads`);
    if (platform) url.searchParams.set("platform", platform);
    if (q) url.searchParams.set("q", q);
    const res = await fetch(url);
    const data = await res.json();
    setRows(data);
  };

  useEffect(()=>{ load(); }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex gap-3 mb-4">
        <select className="border rounded px-3 py-2" value={platform} onChange={e=>setPlatform(e.target.value)}>
          <option value="">كل المنصات</option>
          <option value="meta">Meta</option>
          <option value="tiktok">TikTok</option>
          <option value="snap">Snapchat</option>
        </select>
        <input className="border rounded px-3 py-2 flex-1" placeholder="بحث بالاسم/الهاتف/الإيميل" value={q} onChange={e=>setQ(e.target.value)} />
        <button onClick={load} className="bg-[var(--brown)] text-white rounded px-4">بحث</button>
      </div>
      <div className="overflow-auto border rounded-2xl bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-right p-2">المنصة</th>
              <th className="text-right p-2">الاسم</th>
              <th className="text-right p-2">الهاتف</th>
              <th className="text-right p-2">الإيميل</th>
              <th className="text-right p-2">الحملة/النموذج</th>
              <th className="text-right p-2">تاريخ الإنشاء</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r=> (
              <tr key={r.external_lead_id} className="border-t">
                <td className="p-2">{r.platform}</td>
                <td className="p-2">{r.full_name || '-'}</td>
                <td className="p-2">{r.phone || '-'}</td>
                <td className="p-2">{r.email || '-'}</td>
                <td className="p-2">{r.form_id || r.campaign_id || '-'}</td>
                <td className="p-2">{new Date(r.created_at).toLocaleString()}</td>
              </tr>
            ))}
            {!rows.length && (<tr><td className="p-4" colSpan={6}>لا توجد بيانات.</td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Page(){
  return (
    <main>
      <ConnectAccounts />
      <LeadsTable />
    </main>
  );
}
