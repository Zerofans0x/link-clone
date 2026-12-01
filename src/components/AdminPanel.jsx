import { useState } from 'react';

const AdminPanel = () => {
    const [token, setToken] = useState('');
    const [chatId, setChatId] = useState('');
    const [logs, setLogs] = useState([]);

    const saveConfig = async () => {
        await fetch('http://localhost:5000/api/admin/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ botToken: token, chatId })
        });
        alert('Saved!');
        fetchLogs();
    };

    const fetchLogs = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/admin/logs');
            const data = await res.json();
            setLogs(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded shadow">
                    <h2 className="font-bold mb-4">Config</h2>
                    <input className="border p-2 w-full mb-2" placeholder="Bot Token" value={token} onChange={e => setToken(e.target.value)} />
                    <input className="border p-2 w-full mb-4" placeholder="Chat ID" value={chatId} onChange={e => setChatId(e.target.value)} />
                    <button onClick={saveConfig} className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
                </div>
                <div className="bg-white p-6 rounded shadow overflow-y-auto h-96">
                     <h2 className="font-bold mb-4">Logs</h2>
                     <button onClick={fetchLogs} className="text-xs bg-gray-200 p-2 rounded mb-4">Refresh</button>
                     {logs.length === 0 ? <div className="text-gray-400">No logs...</div> : 
                        logs.map((log, i) => (
                            <div key={i} className="border-b py-2 text-sm">
                                <div className="font-bold">{log.type}</div>
                                <div className="text-xs text-gray-500">{log.timestamp}</div>
                                <div>{JSON.stringify(log.details)}</div>
                            </div>
                        ))
                     }
                </div>
            </div>
        </div>
    )
}
export default AdminPanel;
