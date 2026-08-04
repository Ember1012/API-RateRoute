import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { ApiResponse, Group } from '../lib/types';

export const Groups = () => {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res: ApiResponse<Group[]> = await api.getGroups();
        if (res.success && res.data) {
          setGroups(res.data);
        } else {
          setError(res.error || 'Failed to load groups');
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading groups...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Groups</h1>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Multiplier</th>
              <th className="px-6 py-3 text-left">Enabled</th>
            </tr>
          </thead>
          <tbody>
            {groups.map(g => (
              <tr key={g.id}>
                <td className="px-6 py-4">{g.name}</td>
                <td className="px-6 py-4">{g.multiplier}</td>
                <td className="px-6 py-4">{g.enabled ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};