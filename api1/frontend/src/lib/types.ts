export interface Provider {
  id: string;
  name: string;
  code: string;
  base_url: string;
  credit_usd_per_cny: string;
  enabled: boolean;
  timeout_seconds: number;
  max_retries: number;
  status: string;
  last_check_at?: string;
  last_error?: string;
  created_at: string;
  updated_at: string;
}

export interface Group {
  id: string;
  provider_id: string;
  name: string;
  code: string;
  multiplier: string;
  enabled: boolean;
  priority: number;
  max_concurrency: number;
  cooldown_seconds: number;
  base_url_override?: string;
  status: string;
  current_concurrency?: number;
  consecutive_failures?: number;
  cooldown_until?: string;
  last_success_at?: string;
  last_failure_at?: string;
  last_error?: string;
  created_at: string;
  updated_at: string;
}

export interface GroupModel {
  id: string;
  group_id: string;
  request_model: string;
  upstream_model?: string;
  enabled: boolean;
  model_multiplier: string;
  input_price_override?: string;
  output_price_override?: string;
  cached_input_price_override?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ApiKey {
  id: string;
  prefix?: string;
  mask?: string;
  created_at: string;
  updated_at: string;
  revoked_at?: string;
}

export interface CreatedApiKey {
  key: string;
}

export interface RequestLog {
  id: string;
  request_id: string;
  client_key_id: string;
  request_model: string;
  upstream_model?: string;
  provider_id: string;
  group_id: string;
  is_stream: boolean;
  status_code: number;
  input_tokens: number;
  output_tokens: number;
  cached_input_tokens: number;
  effective_factor: string;
  estimated_cny: string;
  duration: number;
  first_token: number;
  retry: number;
  failure_reason?: string;
  created_at: string;
}

export interface SystemSetting {
  id: number;
  key: string;
  value: string;
}

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};