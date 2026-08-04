import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { ApiResponse, RequestLog } from '../lib/types';

export const Requests = () => {
  const [requests, setRequests] = useState<RequestLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res: ApiResponse<RequestLog[]> = await api.getRequests();
        if (res.success && res.data) setRequests(res.data);
        else setError(res.error || 'Failed to load requests');
      } catch {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading requests...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Requests</h1>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left">Request Model</th>
              <th className="px-6 py-3 text-left">Upstream Model</th>
              <th className="px-6 py-3 text-left">Provider ID</th>
              <th className="px-6 py-3 text-left">Group ID</th>
              <th className="px-6 py-3 text-left">Status Code</th>
              <th className="px-6 py-3 text-left">Factor</th>
              <th className="px-6 py-3 text-left">Estimated CNY</th>
              <th className="px-6 py-3 text-left">Duration</th>
              <th className="px-6 py-3 text-left">Retry</th>
              <th className="px-6 py-3 text-left">Failure Reason</th>
            </tr>
          </thead>
          <tbody>
            {requests.map(r => (
              <tr key={r.id}>
                <td className="px-6 py-4">{r.request_model}</td>
                <td className="px-6 py-4">{r.upstream_model || '-'}</td>
                <td className="px-6 py-4">{r.provider_id}</td>
                <td className="px-6 py-4">{r.group_id}</td>
                <td className="px-6 py-4">{r.status_code}</td>
                <td className="px-6 py-4">{r.effective_factor}</td>
                <td className="px-6 py-4">{r.estimated_cny}</td>
                <td className="px-6 py-4">{r.duration} ms</td>
                <td className="px-6 py-4">{r.retry}</td>
                <td className="px-6 py-4">{r.failure_reason || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};