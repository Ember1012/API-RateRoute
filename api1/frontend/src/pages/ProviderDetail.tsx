import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { ApiResponse, Provider } from '../lib/types';

export const ProviderDetail = () => {
  const [provider, setProvider] = useState<Provider | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // For demo, use a fake id; in real use params
        const res: ApiResponse<Provider[]> = await api.getProviders();
        if (res.success && res.data && res.data.length > 0) {
          setProvider(res.data[0]);
        } else {
          setError(res.error || 'No provider data');
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading provider detail...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!provider) return <div>No provider selected</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Provider Detail</h1>
      <div className="bg-white p-6 rounded shadow">
        <p><strong>Name:</strong> {provider.name}</p>
        <p><strong>Code:</strong> {provider.code}</p>
        <p><strong>Credit per CNY:</strong> {provider.credit_usd_per_cny}</p>
      </div>
    </div>
  );
};