import React, { useState } from 'react';
import TableView from './TableView';

export default function ChatMessage({ msg }) {
  const [feedback, setFeedback] = useState(msg.feedback || { likes: 0, dislikes: 0 });

  async function sendFeedback(type){
    try {
      await fetch(`http://localhost:4000/api/sessions/${window.location.pathname.split('/')[2]}/message/${msg.id}/feedback`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ type })
      });
      setFeedback(f => ({ ...f, [type==='like'?'likes':'dislikes']: f[type==='like'?'likes':'dislikes'] + 1 }));
    } catch(e){ console.error(e); }
  }

  return (
    <div className="p-3 rounded bg-white dark:bg-gray-700 shadow">
      <div className="font-semibold mb-2">Q: {msg.question}</div>
      <div className="mb-2 text-sm text-gray-600 dark:text-gray-200">{msg.response.description}</div>
      <TableView columns={msg.response.columns} rows={msg.response.rows} />
      <div className="mt-2 flex items-center gap-4">
        <button onClick={()=>sendFeedback('like')}>👍 {feedback.likes}</button>
        <button onClick={()=>sendFeedback('dislike')}>👎 {feedback.dislikes}</button>
      </div>
    </div>
  );
}
