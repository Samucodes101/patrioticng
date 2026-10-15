import type { CloudinaryImageMetadata } from "@/types/cloudinary";

export const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
export const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
export const CLOUDINARY_UPLOAD_FOLDER = import.meta.env.VITE_CLOUDINARY_UPLOAD_FOLDER;
export const isCloudinaryConfigured = Boolean(CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET);

export const CLOUDINARY_IMAGE_MAX_BYTES = 5 * 1024 * 1024;
export const CLOUDINARY_ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
];

export function getCloudinaryUploadUrl(cloudName: string): string {
  return `https://api.cloudinary.com/v1_1/${cloudName}/upload`;
}

export function validateCloudinaryImageFile(file: File): string | null {
  if (!CLOUDINARY_ALLOWED_TYPES.includes(file.type)) {
    return "Only JPG, PNG, WEBP, AVIF and GIF images are allowed.";
  }

  if (file.size > CLOUDINARY_IMAGE_MAX_BYTES) {
    return "Image must be 5MB or smaller.";
  }

  return null;
}

export async function uploadImageToCloudinary(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<CloudinaryImageMetadata> {
  const cloudName = CLOUDINARY_CLOUD_NAME;
  const preset = CLOUDINARY_UPLOAD_PRESET;
  const folder = CLOUDINARY_UPLOAD_FOLDER;

  if (!cloudName || !preset) {
    throw new Error("Missing Cloudinary configuration. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET.");
  }

  const url = getCloudinaryUploadUrl(cloudName);
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", preset);

  if (folder) {
    formData.append("folder", folder);
  }

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText) as CloudinaryImageMetadata;
          resolve(response);
        } catch (error) {
          reject(new Error("Unable to parse Cloudinary response."));
        }
      } else {
        reject(new Error(`Cloudinary upload failed with status ${xhr.status}.`));
      }
    };

    xhr.onerror = () => reject(new Error("Network error during Cloudinary upload."));
    xhr.onabort = () => reject(new Error("Cloudinary upload aborted."));
    xhr.send(formData);
  });
}
