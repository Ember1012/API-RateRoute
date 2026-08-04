import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { ApiResponse, RequestLog } from '../lib/types';

export const Dashboard = () => {
  const [requests, setRequests] = useState<RequestLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res: ApiResponse<{ authenticated: boolean }> = await api.getSession();
        if (!res.success || !res.data?.authenticated) {
          window.location.href = '/admin/login';
          return;
        }
        // Fetch sample data
        const reqRes = await api.getRequests();
        if (reqRes.success) {
          setRequests(reqRes.data || []);
        }
      } catch (err) {
        setError('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    checkSession();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold">Total Requests</h3>
          <p className="text-4xl">{requests.length}</p>
        </div>
        {/* more cards */}
      </div>
      <div className="mt-8">
        <h3>Recent Requests</h3>
        <table className="w-full">
          <thead>
            <tr>
              <th>Request Model</th>
              <th>Estimated CNY</th>
              <th>Status Code</th>
            </tr>
          </thead>
          <tbody>
            {requests.slice(0, 5).map(r => (
              <tr key={r.id}>
                <td>{r.request_model}</td>
                <td>{r.estimated_cny}</td>
                <td>{r.status_code}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};