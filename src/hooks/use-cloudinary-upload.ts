import { useCallback, useState } from "react";
import { uploadImageToCloudinary, validateCloudinaryImageFile } from "@/lib/cloudinary";
import type { CloudinaryImageMetadata } from "@/types/cloudinary";

export type CloudinaryUploadStatus = "idle" | "uploading" | "success" | "error";

export interface CloudinaryUploadState {
  status: CloudinaryUploadStatus;
  progress: number;
  error: string | null;
  result: CloudinaryImageMetadata | null;
}

export const initialCloudinaryUploadState: CloudinaryUploadState = {
  status: "idle",
  progress: 0,
  error: null,
  result: null,
};

export function useCloudinaryUpload() {
  const [status, setStatus] = useState<CloudinaryUploadStatus>(initialCloudinaryUploadState.status);
  const [progress, setProgress] = useState<number>(initialCloudinaryUploadState.progress);
  const [error, setError] = useState<string | null>(initialCloudinaryUploadState.error);
  const [result, setResult] = useState<CloudinaryImageMetadata | null>(initialCloudinaryUploadState.result);
  const [currentFileKey, setCurrentFileKey] = useState<string | null>(null);

  const upload = useCallback(async (file: File) => {
    const validationError = validateCloudinaryImageFile(file);
    if (validationError) {
      setError(validationError);
      setStatus("error");
      throw new Error(validationError);
    }

    const fileKey = `${file.name}-${file.size}-${file.lastModified}`;
    if (fileKey === currentFileKey && result) {
      return result;
    }

    setStatus("uploading");
    setProgress(0);
    setError(null);

    try {
      const uploadResult = await uploadImageToCloudinary(file, (percent) => {
        setProgress(percent);
      });
      setResult(uploadResult);
      setCurrentFileKey(fileKey);
      setStatus("success");
      setProgress(100);
      return uploadResult;
    } catch (uploadError: any) {
      const message = uploadError?.message || "Upload failed.";
      setError(message);
      setStatus("error");
      setProgress(0);
      throw uploadError;
    }
  }, [currentFileKey, result]);

  const reset = useCallback(() => {
    setStatus("idle");
    setProgress(0);
    setError(null);
    setResult(null);
    setCurrentFileKey(null);
  }, []);

  return {
    status,
    progress,
    error,
    result,
    upload,
    reset,
  };
}
