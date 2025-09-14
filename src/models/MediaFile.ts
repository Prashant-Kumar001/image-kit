import mongoose, { Document, Schema } from "mongoose";

export interface IMediaFile {
  _id?: string; 
  fileId: string;
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
  fileType: string;
  file_type?: string;
  size: number;
  width: number;
  height: number;
  tags: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

const MediaFileSchema = new Schema<IMediaFile>(
  {
    fileId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      trim: true,
      maxlength: 255,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    url: {
      type: String,
      required: true,
      validate: {
        validator: function (v: string) {
          return /^https?:\/\/.+/.test(v);
        },
        message: "URL must be a valid HTTP/HTTPS URL",
      },
    },
    thumbnailUrl: {
      type: String,
      validate: {
        validator: function (v: string) {
          return !v || /^https?:\/\/.+/.test(v);
        },
        message: "Thumbnail URL must be a valid HTTP/HTTPS URL",
      },
    },
    fileType: {
      type: String,
      required: true,
      lowercase: true,
    },
    size: {
      type: Number,
      required: true,
      min: 0,
    },
    width: {
      type: Number,
      min: 0,
    },
    height: {
      type: Number,
      min: 0,
    },

    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

MediaFileSchema.index({ uploadedAt: -1 });
MediaFileSchema.index({ mediaType: 1, uploadedAt: -1 });
MediaFileSchema.index({ tags: 1 });
MediaFileSchema.index({ isActive: 1, uploadedAt: -1 });

const MediaFile =
  mongoose.models?.MediaFile ||
  mongoose.model<IMediaFile>("MediaFile", MediaFileSchema);

export default MediaFile;
