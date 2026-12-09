import adminApi from "@/api/adminApi";
import type { UploadCreate, UploadResponse } from "@/types/uploads";

export const uploadEndpoints = {
  uploads: {
    post: (body: UploadCreate) => {
      const formData = new FormData();
      formData.append("file", body.file);
      return adminApi
        .post<UploadResponse>("/uploads", formData)
        .then((res) => res.data);
    },
    delete: (filename: string) =>
      adminApi.delete<void>(`/uploads${filename}`).then((res) => res.data),
  },
};
