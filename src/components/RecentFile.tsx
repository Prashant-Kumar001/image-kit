import React from 'react'
import Image from 'next/image';
import { IMediaFile } from "@/models/MediaFile";

type media = {
  currentFile: IMediaFile | null;
  formatFileSize: (bytes: number) => string
};

const RecentFile = ({ currentFile, formatFileSize }: media) => {
  return (
    <div>
      {currentFile && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Recently Uploaded
          </h2>
          <div className="border rounded-lg p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-shrink-0">
                {currentFile.fileType === "image" ? (
                  <Image
                    src={currentFile.thumbnailUrl || currentFile.url}
                    alt={currentFile.title}
                    width={200}
                    height={100}
                  />
                ) : (
                  <video controls width="200" className="rounded-lg">
                    <source src={currentFile.url} type={currentFile.fileType} />
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-gray-900">
                  {currentFile.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Type: {currentFile.fileType} • Size:{" "}
                  {formatFileSize(currentFile.size)}
                </p>
                {currentFile.width && currentFile.height && (
                  <p className="text-sm text-gray-500">
                    Dimensions: {currentFile.width} × {currentFile.height}
                  </p>
                )}
                <p className="text-sm text-gray-500">
                  Uploaded: {new Date(currentFile.updatedAt!).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecentFile