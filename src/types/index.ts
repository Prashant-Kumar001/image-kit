interface fileUploadParams {
  expire?: number;
  token?: string;
  signature?: string;
  publicKey?: string;
  file?: File;
  fileName?: string;
  onProgress?: (event: ProgressEvent) => void;
  onSuccess?: (response: any) => void;
  onError?: (error: any) => void;
  fileType?: "image" | "video";
  abortSignal?: AbortSignal;
}

const FILE_TYPES = {
  IMAGE: "image",
  VIDEO: "video",
} as const;

const MAX_FILE_SIZE = 100 * 1024 * 1024;

const SUPPORTED_FORMATS = {
  image: [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/svg+xml",
  ],
  video: [
    "video/mp4",
    "video/webm",
    "video/ogg",
    "video/avi",
    "video/mov",
    "video/wmv",
  ],
};

interface ValidationError {
  type: "size" | "format" | "general";
  message: string;
}

interface FileValidation {
  isValid: boolean;
  error?: ValidationError;
}

interface FileWithValidation extends File {
  validation?: FileValidation;
}

export {
  FILE_TYPES,
  MAX_FILE_SIZE,
  SUPPORTED_FORMATS,
};

export type {
  fileUploadParams,
  ValidationError,
  FileValidation,
  FileWithValidation,
};
