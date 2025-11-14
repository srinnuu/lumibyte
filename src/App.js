import React, { useEffect, useState } from 'react';
import LeftPanel from './components/LeftPanel';
import ChatPanel from './components/ChatPanel';

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [selectedSession, setSelectedSession] = useState(null);

  useEffect(() => {
    document.body.classList.remove('light','dark');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="h-screen flex">
      <LeftPanel
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        theme={theme}
        setTheme={setTheme}
        selectedSession={selectedSession}
        setSelectedSession={setSelectedSession}
      />
      <div className="flex-1 p-4">
        <ChatPanel selectedSession={selectedSession} setSelectedSession={setSelectedSession} />
      </div>
    </div>
  );
}
