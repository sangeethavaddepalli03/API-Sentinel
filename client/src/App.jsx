import { useEffect, useState } from 'react';

const MESSAGES = {
  checking: 'Checking the server…',
  online: 'Server is running',
  offline: 'Cannot reach the server. Start it with npm run dev:server, then reload.',
};

export default function App() {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/health', { signal: controller.signal })
      .then((res) => setStatus(res.ok ? 'online' : 'offline'))
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('offline');
      });

    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-screen">
      <header className="bg-slate-900 px-6 py-4 text-lg font-semibold text-white">
        API Sentinel
      </header>
      <p
        role="status"
        className="m-6 max-w-xl rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
      >
        {MESSAGES[status]}
      </p>
    </main>
  );
}
