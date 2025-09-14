"use client";

import { useEffect, useState } from "react";
import MediaFiles from "./MediaFiles";
import { formatFileSize } from "@/app/utils/features";
import { AiOutlineConsoleSql } from "react-icons/ai";

interface IMediaFile {
  _id?: string;
  fileId: string;
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
  fileType: string;
  file_type: string;
  size: number;
  width: number;
  height: number;
  tags: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

const UploadedMediaList = () => {
  const [mediaFiles, setMediaFiles] = useState<IMediaFile[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/media-files");
      const  data  = await res.json();
      setMediaFiles(data?.files || []);
    } catch (err) {
      console.error("Failed to fetch media:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleDelete = async (fileId: string) => {
    try {
      await fetch(`/api/media-files`, {
        method: "DELETE",
        body: JSON.stringify({ fileId }),
      });
      fetchMedia();
    } catch (err) {
      console.error("Failed to delete media:", err);
    }
  };

  return (
    <MediaFiles
      uploadedFiles={mediaFiles}
      fetchUploadedFiles={fetchMedia}
      deleteFile={handleDelete}
      formatFileSize={formatFileSize}
      loading={loading}
    />
  );
};

export default UploadedMediaList;
