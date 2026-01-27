import { ApiResponse, RequestOptions } from "@/types";
import { ApiClientService } from "../interfaces";

export class ApiClient implements ApiClientService {
  private readonly baseUrl: string;
  private readonly defaultTimeout: number;

  constructor() {
    this.baseUrl = "";
    this.defaultTimeout = 10000;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit & {
      timeout?: number;
    } = {}
  ): Promise<ApiResponse<T>> {
    const { timeout = this.defaultTimeout, ...fetchOptions } = options;

    const requestOptions: RequestInit = {
      ...fetchOptions,
    };

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...requestOptions,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        let errorMessage = response.statusText;
        try {
          const errorData = await response.json();
          errorMessage =
            errorData?.errorMessage ||
            errorData?.error ||
            errorData?.message ||
            errorMessage;
        } catch {
          // Keep the statusText as error message
        }

        return {
          status: response.status,
          errorMessage,
          success: false,
        };
      }

      const contentType = response.headers.get("content-type");
      let data: T;

      if (contentType && contentType.includes("application/json")) {
        const jsonData = await response.json();
        data = jsonData.data ?? jsonData;
      } else {
        data = {} as T;
      }

      return {
        status: response.status,
        data,
        message: undefined,
        success: true,
      };
    } catch (error: unknown) {
      const err = error as Error;
      const errorMessage =
        err?.name === "AbortError"
          ? "Timeout: A requisição demorou muito para responder"
          : err?.message || "Erro desconhecido";

      return {
        status: 0,
        errorMessage,
        success: false,
      };
    }
  }

  public get<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "GET",
      headers: {
        ...options.headers,
      },
      timeout: options.timeout,
    });
  }

  public post<T>(
    endpoint: string,
    body: unknown,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: JSON.stringify(body),
      timeout: options.timeout,
    });
  }

  public patch<T>(
    endpoint: string,
    body: unknown,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: JSON.stringify(body),
      timeout: options.timeout,
    });
  }

  public put<T>(
    endpoint: string,
    body: unknown,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: JSON.stringify(body),
      timeout: options.timeout,
    });
  }

  public delete<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "DELETE",
      headers: {
        ...options.headers,
      },
      timeout: options.timeout,
    });
  }
}

export const apiClient = new ApiClient();
