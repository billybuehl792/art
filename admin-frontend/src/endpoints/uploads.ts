import publicApi from "@/api/publicApi";
import type { UploadCreate, UploadResponse } from "@/types/uploads";

export const uploadEndpoints = {
  uploads: {
    post: (body: UploadCreate) => {
      const formData = new FormData();
      formData.append("file", body.file);
      return publicApi
        .post<UploadResponse>("/uploads", formData)
        .then((res) => res.data);
    },
    delete: (filename: string) =>
      publicApi.delete<void>(`/uploads${filename}`).then((res) => res.data),
  },
};
