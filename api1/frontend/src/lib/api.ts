import { 
  Provider, Group, GroupModel, ApiKey, CreatedApiKey, RequestLog, SystemSetting, ApiResponse 
} from './types';

const API_BASE = '/api/admin';

export const api = {
  // Auth
  login: async (username: string, password: string): Promise<ApiResponse<{ token: string }>> => {
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) throw new Error('Login failed');
      return await res.json();
    } catch (e) {
      return { success: false, error: (e as Error).message };
    }
  },

  logout: async (): Promise<ApiResponse<void>> => {
    try {
      const res = await fetch(`${API_BASE}/logout`, {
        method: 'POST',
        credentials: 'include',
      });
      return await res.json();
    } catch {
      return { success: false, error: 'Logout failed' };
    }
  },

  // Session
  getSession: async (): Promise<ApiResponse<{ authenticated: boolean }>> => {
    try {
      const res = await fetch(`${API_BASE}/session`, {
        credentials: 'include',
      });
      return await res.json();
    } catch {
      return { success: false, error: 'Session check failed' };
    }
  },

  // Providers
  getProviders: async (): Promise<ApiResponse<Provider[]>> => {
    const res = await fetch(`${API_BASE}/providers`, { credentials: 'include' });
    if (!res.ok) throw new Error('Failed to fetch providers');
    return await res.json();
  },

  createProvider: async (data: Partial<Provider>): Promise<ApiResponse<Provider>> => {
    const res = await fetch(`${API_BASE}/providers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(data),
    });
    return await res.json();
  },

  updateProvider: async (id: string, data: Partial<Provider>): Promise<ApiResponse<Provider>> => {
    const res = await fetch(`${API_BASE}/providers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(data),
    });
    return await res.json();
  },

  deleteProvider: async (id: string): Promise<ApiResponse<void>> => {
    const res = await fetch(`${API_BASE}/providers/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    return await res.json();
  },

  // Groups
  getGroups: async (_providerId?: string): Promise<ApiResponse<Group[]>> => {
    const res = await fetch(`${API_BASE}/groups`, { credentials: 'include' });
    return await res.json();
  },

  createGroup: async (data: Partial<Group>): Promise<ApiResponse<Group>> => {
    const res = await fetch(`${API_BASE}/groups`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(data),
    });
    return await res.json();
  },

  // Models
  getModels: async (groupId: string): Promise<ApiResponse<GroupModel[]>> => {
    const res = await fetch(`${API_BASE}/groups/${groupId}/models`, { credentials: 'include' });
    return await res.json();
  },

  // API Keys
  getApiKeys: async (): Promise<ApiResponse<ApiKey[]>> => {
    const res = await fetch(`${API_BASE}/api-keys`, { credentials: 'include' });
    return await res.json();
  },

  createApiKey: async (): Promise<ApiResponse<CreatedApiKey>> => {
    const res = await fetch(`${API_BASE}/api-keys`, {
      method: 'POST',
      credentials: 'include',
    });
    return await res.json();
  },

  // Requests
  getRequests: async (): Promise<ApiResponse<RequestLog[]>> => {
    const res = await fetch(`${API_BASE}/requests`, { credentials: 'include' });
    return await res.json();
  },

  // Settings
  getSettings: async (): Promise<ApiResponse<SystemSetting[]>> => {
    const res = await fetch(`${API_BASE}/settings`, { credentials: 'include' });
    return await res.json();
  },
}