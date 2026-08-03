import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { ApiResponse, ApiKey, CreatedApiKey } from '../lib/types';

export const ApiKeys = () => {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [newKey, setNewKey] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res: ApiResponse<ApiKey[]> = await api.getApiKeys();
        if (res.success && res.data) setApiKeys(res.data);
        else setError(res.error || 'Failed to load keys');
      } catch {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCreate = async () => {
    try {
      const res: ApiResponse<CreatedApiKey> = await api.createApiKey();
      if (res.success && res.data) {
        setNewKey(res.data.key);
        setShowPopup(true);
      } else setError(res.error || 'Create failed');
    } catch {
      setError('Network error');
    }
  };

  if (loading) return <div>Loading API keys...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">API Keys</h1>
      <button className="bg-blue-600 text-white px-4 py-2 rounded mb-4" onClick={handleCreate}>Create New Key</button>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left">Prefix</th>
              <th className="px-6 py-3 text-left">Mask</th>
              <th className="px-6 py-3 text-left">Revoked At</th>
            </tr>
          </thead>
          <tbody>
            {apiKeys.map(k => (
              <tr key={k.id}>
                <td className="px-6 py-4">{k.prefix || '-'}</td>
                <td className="px-6 py-4">{k.mask || '-'}</td>
                <td className="px-6 py-4">{k.revoked_at || 'Active'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showPopup && newKey && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow">
            <p className="font-bold mb-4">New API Key:</p>
            <p className="font-mono break-all">{newKey}</p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded" onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};