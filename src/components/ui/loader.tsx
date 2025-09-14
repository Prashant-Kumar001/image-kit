import { Loader2 } from "lucide-react";
import { BiLoader } from "react-icons/bi";
import React from "react";

interface LoaderProps {
  message?: string;
  size?: number;
  color?: string;
}

const Loader = ({
  message = "Loading...",
  size = 12,
  color = "blue-500",
}: LoaderProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <BiLoader
        className={`animate-spin`}
        aria-hidden="true"
        size={size}
        color={color}
      />
      <span className="text-gray-500 text-sm">{message}</span>
    </div>
  );
};

export default Loader;
