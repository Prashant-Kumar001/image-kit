"use client";
import UploadMedia from "@/components/UploadMedia";
import { IMediaFile } from "@/models/MediaFile";
import React from "react";

const page = () => {
  const onSuccess = async (res: any) => {
    const metadata: IMediaFile = {
      fileId: res.fileId,
      title: res.filePath,
      description: "",
      url: res.url,
      thumbnailUrl: res.thumbnailUrl || res.url,
      fileType: res.fileType,
      size: res.size,
      width: res.width,
      height: res.height,
      tags: [],
    };

    try {
      const storeRes = await fetch("/api/media-files", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(metadata),
      });

      if (!storeRes.ok) {
        throw new Error(`Failed to save media: ${storeRes.statusText}`);
      }

      console.log("Media stored in MongoDB.");
    } catch (err) {
      console.error("Error storing media:", err);
    }
  };

  // Zf^6E.spTr/9Z^G
  // amazone pa
  return (
    <main>
      <UploadMedia
        filetype="image"
        onSuccess={onSuccess}
        onError={(err) => console.error("Upload failed:", err)}
        onProgress={(p) => console.log(`Progress: ${p.toFixed(2)}%`)}
      />
    </main>
  );
};

export default page;
