import { useState } from 'react';
import axios from 'axios';

const AdminPanel = () => {
    const [token, setToken] = useState('');
    const [chatId, setChatId] = useState('');
    const [logs, setLogs] = useState([]);

    const saveConfig = async () => {
        await axios.post('http://localhost:5000/api/admin/config', { botToken: token, chatId });
        alert('Settings Saved!');
        fetchLogs();
    };

    const fetchLogs = async () => {
        const res = await axios.get('http://localhost:5000/api/admin/logs');
        setLogs(res.data);
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="font-bold mb-4">Telegram Bot Config</h2>
                    <input className="w-full border p-2 mb-2 rounded" placeholder="Bot Token" value={token} onChange={e => setToken(e.target.value)} />
                    <input className="w-full border p-2 mb-4 rounded" placeholder="Chat ID" value={chatId} onChange={e => setChatId(e.target.value)} />
                    <button onClick={saveConfig} className="bg-blue-600 text-white px-4 py-2 rounded">Save Config</button>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <button onClick={fetchLogs} className="text-sm bg-gray-200 px-3 py-1 rounded mb-4">Refresh Logs</button>
                    <h2 className="font-bold mb-4">Live Event Logs</h2>
                    <div className="h-64 overflow-y-auto space-y-2">
                        {logs.slice().reverse().map((log, i) => (
                            <div key={i} className="border-b pb-2 text-sm">
                                <div className="font-mono text-gray-500 text-xs">{log.timestamp}</div>
                                <div className="font-bold text-indigo-600">{log.type}</div>
                                <div>User: {log.userId}</div>
                                <div>Details: {JSON.stringify(log.details)}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminPanel;
