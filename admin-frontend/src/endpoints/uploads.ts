import publicApiClient from "@/api/publicApi";
import type { UploadCreate, UploadResponse } from "@/types/uploads";

export const uploadEndpoints = {
  uploads: {
    post: (body: UploadCreate) => {
      const formData = new FormData();
      formData.append("file", body.file);
      return publicApiClient.post<UploadResponse>("/uploads", formData);
    },
    delete: (filename: string) =>
      publicApiClient.delete<void>(`/uploads${filename}`),
  },
};
