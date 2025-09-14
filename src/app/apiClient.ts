import { IMediaFile } from "@/models/MediaFile";

export type videoDataType = Omit<IMediaFile, "_id" | "createdAt" | "updatedAt">;

type fath = {
  method: "GET" | "POST" | "PUT" | "DELETE";
  headers?: Record<string, string>;
  body?: any;
};

class ApiClient {
  private async fetch<T>(endPoints: string, options: fath): Promise<T> {
    const { method = "GET", headers = {}, body } = options;
    const defaultHeaders = {
      "Content-Type": "application/json",
      ...headers,
    };

    const response = await fetch(`/api/${endPoints}`, {
      method,
      headers: defaultHeaders,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "An error occurred");
    }
    return response.json() as Promise<T>;
  }

  async getVideos() {
    return this.fetch("/videos", { method: "GET" });
  }

  async createVideos(videoData: videoDataType) {
    return this.fetch("/videos", {
      method: "POST",
      body: videoData,
    });
  }
}

export const apiClient = new ApiClient();
