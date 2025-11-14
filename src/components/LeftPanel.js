import React, { useEffect, useState } from 'react';

export default function LeftPanel({ collapsed, setCollapsed, theme, setTheme, selectedSession, setSelectedSession }) {
  const [sessions, setSessions] = useState([]);

  async function fetchSessions(){
    try {
      const res = await fetch('http://localhost:4000/api/sessions');
      const data = await res.json();
      setSessions(data.sessions || []);
    } catch(e){ console.error(e); }
  }

  useEffect(()=>{ fetchSessions(); }, []);

  async function newChat(){
    const res = await fetch('http://localhost:4000/api/sessions', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ title: `Chat ${new Date().toLocaleTimeString()}` })
    });
    const data = await res.json();
    setSessions(s => [{ id: data.sessionId, title: data.title, createdAt: new Date().toISOString(), messages: [] }, ...s]);
    setSelectedSession(data.sessionId);
    window.history.pushState({}, '', `/session/${data.sessionId}`);
  }

  return (
    <div className={`transition-all duration-200 bg-gray-100 dark:bg-gray-800 ${collapsed ? 'w-16' : 'w-72'} p-2`}>
      <div className="flex justify-between items-center mb-4">
        {!collapsed && <h2 className="font-bold">Chats</h2>}
        <div className="flex items-center gap-2">
          <button onClick={()=>setCollapsed(c => !c)} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">☰</button>
          <button onClick={()=>setTheme(t => t === 'light' ? 'dark' : 'light')} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            {theme === 'light' ? '🌞' : '🌙'}
          </button>
        </div>
      </div>
      <div className="mb-4">
        <button onClick={newChat} className="w-full py-2 rounded bg-blue-500 text-white">+ New Chat</button>
      </div>
      <div>
        {sessions.map(s => (
          <div key={s.id} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer ${selectedSession===s.id? 'bg-blue-200 dark:bg-blue-700':''}`} onClick={()=>{ setSelectedSession(s.id); window.history.pushState({}, '', `/session/${s.id}`); }}>
            <div className="text-sm font-medium">{s.title}</div>
            <div className="text-xs text-gray-500 dark:text-gray-300">{new Date(s.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-xs text-gray-600 dark:text-gray-300">
        <div>User: Demo User</div>
        <div className="mt-2">ID: demo-001</div>
      </div>
    </div>
  );
}
