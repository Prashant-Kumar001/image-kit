"use client";

import React, { useState } from "react";
import { IMediaFile } from "@/models/MediaFile";
import Loader from "./ui/loader";
import { buildSrc, Image, ImageKitProvider, Video } from "@imagekit/next";
import { Button } from "./ui/button";

interface MediaFilesProps {
  uploadedFiles: IMediaFile[];
  fetchUploadedFiles: () => void;
  deleteFile: (fileId: string) => void;
  formatFileSize: (size: number) => string;
  loading?: boolean;
}

const MediaFiles = ({
  uploadedFiles,
  fetchUploadedFiles,
  deleteFile,
  formatFileSize,
  loading = false,
}: MediaFilesProps) => {


  return (
    <div className="bg-white rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          All Files ({uploadedFiles.length})
        </h2>
        <Button variant={"default"} onClick={fetchUploadedFiles}>
          Refresh
        </Button>
      </div>

      {loading ? (
        <Loader message="Loading media files..." size={25} color="gray" />
      ) : uploadedFiles.length === 0 ? (
        <div className="text-center text-gray-500 col-span-3 py-8">
          No media files found.
        </div>
      ) : (
        <div className="flex gap-1.5 flex-wrap">
          {uploadedFiles.map((file, index) => (
            <div key={file.fileId || index} className="">
              <div className="">
                {file.fileType.startsWith("image") ? (
                  <ImageKitProvider urlEndpoint="https://ik.imagekit.io/your_imagekit_id">
                    <Image
                      src={file.thumbnailUrl || file.url}
                      width={200}
                      height={300}
                      priority
                      alt={file.title || "Media File"}
                      style={{
                        height: "auto",
                        width: "auto",
                        objectFit: "cover",
                      }}
                   
                    />
                  </ImageKitProvider>
                ) : (
                  <Video
                    urlEndpoint="https://ik.imagekit.io/your_imagekit_id"
                    src={file.url}
                    controls
                    width={500}
                    height={500}
                  />
                )}
              </div>

              <div className="p-4">
                <h3 className=" text-sm font-semibold text-gray-800 truncate">
                  {file.title.slice(0, 20) || "Untitled"}...
                </h3>
                <p className="text-[10px] font-bold text-gray-500 mt-1">
                  {file.fileType} • {formatFileSize(file.size)}
                </p>
                {file.description && (
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                    {file.description}
                  </p>
                )}

                <div className="flex justify-between items-center mt-4">
                  <span className="text-[8px] font-bold text-gray-400">
                    {new Date(file.createdAt || "").toLocaleDateString()}
                  </span>
                  <Button
                    onClick={() => deleteFile(file.fileId)}
                    variant={"destructive"}
                    size={"sm"}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MediaFiles;
