import { useState, useEffect } from 'react';
import type { ApiResponse, SystemSetting } from '../lib/types';
import { api } from '../lib/api';

export const Settings = () => {
  const [settings, setSettings] = useState<SystemSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res: ApiResponse<SystemSetting[]> = await api.getSettings();
        if (res.success && res.data) {
          setSettings(res.data);
        } else {
          setError(res.error || 'Failed to load settings');
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading settings...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (settings.length === 0) return <div>No settings</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <div className="bg-white p-6 rounded shadow">
        {settings.map((setting) => (
          <p key={setting.id}><strong>{setting.key}:</strong> {setting.value}</p>
        ))}
      </div>
    </div>
  );
};