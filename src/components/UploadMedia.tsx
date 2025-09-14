"use client";
import {
  ImageKitAbortError,
  ImageKitInvalidRequestError,
  ImageKitServerError,
  ImageKitUploadNetworkError,
  upload,
  
} from "@imagekit/next";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Progress } from "./ui/progress";

interface UploadExampleProps {
  onSuccess?: (response: any) => void;
  onError?: (error: any) => void;
  onProgress?: (progress: number) => void;
  filetype?: "image" | "video";
}

const UploadMedia = ({
  onSuccess,
  onError,
  onProgress,
  filetype = "image",
}: UploadExampleProps) => {
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortController = new AbortController();
  const router = useRouter();

  const allowedTypes =
    filetype === "image"
      ? ["image/jpeg", "image/png", "image/gif", "image/webp"]
      : ["video/mp4", "video/webm", "video/ogg"];

  const authenticator = async () => {
    const response = await fetch("/api/upload-auth");
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Request failed with status ${response.status}: ${errorText}`
      );
    }
 
    const data = await response.json();
    const { signature, expire, token, publicKey } = data;
    return { signature, expire, token, publicKey };
  };

  const handleUpload = async () => {
    setErrorMsg(null);
    const fileInput = fileInputRef.current;
    if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
      alert("Please select a file to upload");
      return;
    }

    const file = fileInput.files[0];

    if (!allowedTypes.includes(file.type)) {
      setErrorMsg(`Only ${filetype}s are allowed`);
      return;
    }

    let authParams;
    try {
      authParams = await authenticator();
    } catch (authError) {
      console.error("Authentication error:", authError);
      setErrorMsg("Authentication failed.");
      onError?.(authError);
      return;
    }

    const { signature, expire, token, publicKey } = authParams;

    try {
      const uploadResponse = await upload({
        expire,
        token,
        signature,
        publicKey,
        file,
        fileName: file.name,
        onProgress: (event) => {
          const percent = (event.loaded / event.total) * 100;
          setProgress(percent);
          onProgress?.(percent);
        },
        abortSignal: abortController.signal,
      });
      onSuccess?.(uploadResponse);
      router.push("/");
    } catch (error) {
      if (error instanceof ImageKitAbortError) {
        console.error("Upload aborted:", error.reason);
      } else if (error instanceof ImageKitInvalidRequestError) {
        console.error("Invalid request:", error.message);
      } else if (error instanceof ImageKitUploadNetworkError) {
        console.error("Network error:", error.message);
      } else if (error instanceof ImageKitServerError) {
        console.error("Server error:", error.message);
      } else {
        console.error("Unknown error:", error);
      }
      setErrorMsg("Upload failed.");
      onError?.(error);
    }
  };

  return (
      <div className="max-w-lg mx-auto bg-white shadow-md rounded-xl p-6 border border-gray-200 space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Upload a File</h2>
          <p className="text-sm text-gray-500">
            Only {filetype}s are allowed. Max size: 100MB
          </p>
        </div>

        <div className="flex flex-col items-center justify-center w-full">
          <label
            htmlFor="file-upload"
            className="cursor-pointer w-full flex items-center justify-center px-6 py-4 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition"
          >
            <svg
              className="w-6 h-6 text-gray-400 mr-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M12 12v9m0 0l-3-3m3 3l3-3M12 3v9m0 0L9 9m3 3l3-3" />
            </svg>
            <span className="text-sm text-gray-600">
              Click to select or drag & drop your file
            </span>
            <input
              id="file-upload"
              type="file"
              ref={fileInputRef}
              accept={allowedTypes.join(",")}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setSelectedFile(file);
                  setErrorMsg(null);
                  setProgress(0);
                }
              }}
            />
          </label>
        </div>

        {selectedFile && (
          <div className="w-full space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-700">
                Selected File: {selectedFile.name}
              </p>
              <button
                className="text-red-600 text-sm hover:underline"
                onClick={() => {
                  fileInputRef.current!.value = "";
                  setSelectedFile(null);
                  setProgress(0);
                  setErrorMsg(null);
                }}
              >
                Remove
              </button>
            </div>

            {/* Show Preview */}
            {filetype === "image" ? (
              <img
                src={URL.createObjectURL(selectedFile)}
                alt="Preview"
                className="w-full max-h-48 object-contain rounded-md border"
              />
            ) : (
              <video
                src={URL.createObjectURL(selectedFile)}
                controls
                className="w-full max-h-48 rounded-md border"
              />
            )}
          </div>
        )}

        <button
          type="button"
          onClick={handleUpload}
          className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 transition"
        >
          Upload File
        </button>

        {progress > 0 && (
          <div className="space-y-1">
            <Progress value={progress} className="w-full h-3" />
          </div>
        )}

        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 text-sm text-red-700 rounded-md">
            {errorMsg}
          </div>
        )}
      </div>
  );
};

export default UploadMedia;
