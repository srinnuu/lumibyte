import React, { useEffect, useState } from 'react';
import ChatMessage from './ChatMessage';

export default function ChatPanel({ selectedSession, setSelectedSession }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    const parts = window.location.pathname.split('/');
    if (parts[1] === 'session' && parts[2]){
      const sid = parts[2];
      setSelectedSession(sid);
      fetchSession(sid);
    }
  }, []);

  async function fetchSession(id){
    try {
      const res = await fetch(`http://localhost:4000/api/sessions/${id}`);
      if (res.ok){
        const data = await res.json();
        setMessages(data.messages || []);
      } else {
        setMessages([]);
      }
    } catch(e){ console.error(e); }
  }

  useEffect(()=>{ if (selectedSession) fetchSession(selectedSession); }, [selectedSession]);

  async function sendQuestion(){
    if (!input || !selectedSession) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:4000/api/sessions/${selectedSession}/message`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ question: input })
      });
      const data = await res.json();
      setMessages(m => [...m, data]);
      setInput('');
    } catch(e){ console.error(e); }
    setLoading(false);
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-2 space-y-4">
        {messages.length === 0 && <div className="text-gray-500">No messages in this session. Ask a question to start.</div>}
        {messages.map(m => <ChatMessage key={m.id} msg={m} />)}
      </div>
      <div className="p-2 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <input className="flex-1 p-2 rounded border" value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask a question..." />
          <button onClick={sendQuestion} className="px-4 py-2 rounded bg-green-500 text-white" disabled={loading || !selectedSession}>{loading ? '...' : 'Send'}</button>
        </div>
      </div>
    </div>
  );
}
