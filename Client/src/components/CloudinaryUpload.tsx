import { DragEvent, useMemo, useRef, useState } from "react";
import { Upload, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useCloudinaryUpload } from "@/hooks/use-cloudinary-upload";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import type { CloudinaryImageMetadata } from "@/types/cloudinary";
import { cn } from "@/lib/utils";

interface CloudinaryUploadProps {
  value?: CloudinaryImageMetadata | null;
  imageUrl?: string;
  onUploadComplete: (metadata: CloudinaryImageMetadata) => void;
  onRemove: () => void;
  disabled?: boolean;
}

const CloudinaryUpload = ({
  value,
  imageUrl,
  onUploadComplete,
  onRemove,
  disabled,
}: CloudinaryUploadProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const { status, progress, error, upload, reset } = useCloudinaryUpload();

  const previewUrl = useMemo(() => value?.secure_url || imageUrl, [value, imageUrl]);
  const hasPreview = Boolean(previewUrl);

  const handleFile = async (file: File) => {
    try {
      const metadata = await upload(file);
      onUploadComplete(metadata);
    } catch {
      // error state is handled inside the hook
    }
  };

  const handleFiles = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    await handleFile(file);
  };

  const handleDrop = async (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragActive(false);
    await handleFiles(event.dataTransfer.files);
  };

  const handleSelectClick = () => {
    inputRef.current?.click();
  };

  const handleRemove = () => {
    reset();
    onRemove();
  };

  return (
    <div className="space-y-3">
      {!isCloudinaryConfigured && (
        <div className="rounded-3xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-900">
          Cloudinary is not configured. Add <code>VITE_CLOUDINARY_CLOUD_NAME</code> and <code>VITE_CLOUDINARY_UPLOAD_PRESET</code> to your <code>.env</code> file and restart the dev server.
        </div>
      )}
      <div
        className={cn(
          "rounded-3xl border border-dashed p-6 text-center transition-colors",
          isDragActive ? "border-primary bg-primary/10" : "border-border bg-background",
        )}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragActive(true);
        }}
        onDragLeave={() => setIsDragActive(false)}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center gap-3">
          <Upload className="h-6 w-6 text-primary" />
          <div className="space-y-1">
            <p className="text-sm font-medium">Drag & drop image here</p>
            <p className="text-xs text-muted-foreground">
              PNG, JPG, WEBP, AVIF or GIF up to 5MB.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleSelectClick}
            disabled={disabled || status === "uploading" || !isCloudinaryConfigured}
          >
            {status === "uploading" ? "Uploading…" : "Select image"}
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => handleFiles(event.target.files)}
          />
        </div>
      </div>

      {status === "uploading" && <Progress value={progress} />}

      {error && <p className="text-sm text-destructive">{error}</p>}

      {hasPreview && (
        <div className="rounded-3xl border border-border overflow-hidden bg-muted">
          <div className="relative">
            <img src={previewUrl} alt="Image preview" className="h-60 w-full object-cover" />
            <Button
              type="button"
              variant="ghost"
              className="absolute right-3 top-3 rounded-full bg-background/80 p-2"
              onClick={handleRemove}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          {value && (
            <div className="p-4 space-y-2 text-sm text-muted-foreground">
              <p><strong>Size:</strong> {(value.bytes / 1024).toFixed(1)} KB</p>
              <p><strong>Dimensions:</strong> {value.width}×{value.height}</p>
              <p><strong>Format:</strong> {value.format.toUpperCase()}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CloudinaryUpload;
