import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { ApiResponse, GroupModel } from '../lib/types';

export const Models = () => {
  const [models, setModels] = useState<GroupModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res: ApiResponse<GroupModel[]> = await api.getModels('1'); // example group id
        if (res.success && res.data) {
          setModels(res.data);
        } else {
          setError(res.error || 'Failed to load models');
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading models...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Models</h1>
      <div className="bg-white shadow rounded-lg">
        <table className="min-w-full">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left">Request Model</th>
              <th className="px-6 py-3 text-left">Upstream Model</th>
              <th className="px-6 py-3 text-left">Enabled</th>
            </tr>
          </thead>
          <tbody>
            {models.map(m => (
              <tr key={m.id}>
                <td className="px-6 py-4">{m.request_model}</td>
                <td className="px-6 py-4">{m.upstream_model}</td>
                <td className="px-6 py-4">{m.enabled ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};