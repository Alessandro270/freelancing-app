export const useApi = () => {
  const config = useRuntimeConfig();
  const authStore = useAuthStore();

  const baseURL = config.public.apiBase as string;

  const request = async <T = any>(
    path: string,
    options: RequestInit & { params?: Record<string, any> } = {}
  ): Promise<T> => {
    const { params, ...fetchOptions } = options;

    let url = `${baseURL}${path}`;
    if (params) {
      const qs = new URLSearchParams(
        Object.fromEntries(
          Object.entries(params)
            .filter(([, v]) => v !== undefined && v !== null && v !== "")
            .map(([k, v]) => [k, String(v)])
        )
      ).toString();
      if (qs) url += `?${qs}`;
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(fetchOptions.headers as Record<string, string>),
    };
    if (authStore.token) {
      headers["Authorization"] = `Bearer ${authStore.token}`;
    }

    const response = await fetch(url, {
      ...fetchOptions,
      headers,
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({ message: "Error" }));
      throw new Error(err.message || `HTTP ${response.status}`);
    }

    const text = await response.text();
    return text ? JSON.parse(text) : ({} as T);
  };

  return {
    get: <T = any>(path: string, params?: Record<string, any>) =>
      request<T>(path, { method: "GET", params }),

    post: <T = any>(path: string, body: any) =>
      request<T>(path, { method: "POST", body: JSON.stringify(body) }),

    patch: <T = any>(path: string, body: any) =>
      request<T>(path, { method: "PATCH", body: JSON.stringify(body) }),

    delete: <T = any>(path: string) =>
      request<T>(path, { method: "DELETE" }),
  };
};
