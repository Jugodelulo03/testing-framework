import type { APIRequestContext, APIResponse } from '@playwright/test';

type QueryParams = Record<string, string | number | boolean>;

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  get(path: string, params?: QueryParams): Promise<APIResponse> {
    return this.request.get(path, { params });
  }

  post<TPayload extends object>(path: string, payload: TPayload): Promise<APIResponse> {
    return this.request.post(path, { data: payload });
  }

  put<TPayload extends object>(path: string, payload: TPayload): Promise<APIResponse> {
    return this.request.put(path, { data: payload });
  }
}