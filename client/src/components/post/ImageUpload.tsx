import React, { useCallback, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import { uploadImage } from "../../services/cloudinaryService";
import { ImagePlus, X, AlertCircle } from "lucide-react";
import LoadingSpinner from "../ui/LoadingSpinner";
import Button from "../ui/Button";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  error?: string;
}

const MAX_BYTES = 5 * 1024 * 1024;

// Say which rule the file broke, in the writer's terms.
const describeRejection = (rejections: FileRejection[]): string => {
  const code = rejections[0]?.errors[0]?.code;
  if (code === "file-too-large")
    return "That image is over 5 MB. Choose a smaller one.";
  if (code === "file-invalid-type")
    return "That file isn’t an image. Use a JPG, PNG or GIF.";
  return "Choose one image at a time.";
};

const ImageUpload: React.FC<ImageUploadProps> = ({
  value,
  onChange,
  error,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (accepted: File[], rejected: FileRejection[]) => {
      if (rejected.length > 0) {
        setUploadError(describeRejection(rejected));
        return;
      }
      const file = accepted[0];
      if (!file) return;
      setIsUploading(true);
      setUploadError(null);
      try {
        onChange(await uploadImage(file));
      } catch (err) {
        console.error("Upload failed:", err);
        setUploadError("Couldn’t upload that image. Try again.");
      } finally {
        setIsUploading(false);
      }
    },
    [onChange],
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpeg", ".jpg", ".png", ".gif"] },
    maxSize: MAX_BYTES,
    multiple: false,
    noClick: true, // the button below opens the picker; the area takes drops
    noKeyboard: true,
    disabled: isUploading,
  });

  const message = error || uploadError;

  if (value) {
    return (
      <div className="mb-6">
        <figure className="relative border border-rule-soft bg-paper">
          <img
            src={value}
            alt="Cover image preview"
            className="aspect-[16/9] w-full object-cover"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-2 top-2 inline-flex min-h-[44px] items-center gap-1.5 border border-rule bg-sheet px-3 font-label text-label text-ink hover:bg-paper"
          >
            <X size={16} aria-hidden="true" />
            Remove image
          </button>
        </figure>
      </div>
    );
  }

  return (
    <div className="mb-6">
      <div
        {...getRootProps()}
        className={`flex flex-col items-center gap-3 border border-dashed px-6 py-8 text-center transition-colors ${
          isDragActive
            ? "border-press-fg bg-press/10"
            : message
              ? "border-danger"
              : "border-ink-3"
        }`}
      >
        <input {...getInputProps()} aria-label="Cover image file" />
        {isUploading ? (
          <>
            <LoadingSpinner
              size="lg"
              color="current"
              className="text-press-fg"
            />
            <p role="status" className="text-ui text-ink-2">
              Uploading your image…
            </p>
          </>
        ) : (
          <>
            <ImagePlus
              size={32}
              className={isDragActive ? "text-press-fg" : "text-ink-3"}
              aria-hidden="true"
            />
            <p className="text-ui text-ink-2">
              {isDragActive
                ? "Drop it here to upload"
                : "Drag an image here, or choose one from your device."}
            </p>
            <Button type="button" variant="outline" onClick={open}>
              Choose image
            </Button>
            <p className="text-meta text-ink-3">
              JPG, PNG or GIF, up to 5 MB. Wide images work best.
            </p>
          </>
        )}
      </div>
      {message && (
        <p
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-sm text-danger"
        >
          <AlertCircle
            size={15}
            className="mt-0.5 flex-shrink-0"
            aria-hidden="true"
          />
          {message}
        </p>
      )}
    </div>
  );
};

export default ImageUpload;
