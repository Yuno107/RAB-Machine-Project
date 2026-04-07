"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

type Props = {
  onFileUpload: (file: File) => void;
};

export default function UploadBox({ onFileUpload }: Props) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileUpload(acceptedFiles[0]);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [],
      "image/jpeg": [],
      "application/pdf": [],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition
      ${isDragActive ? "border-green-400 shadow-[0_0_20px_#22c55e]" : "border-green-500"}`}
    >
      <input {...getInputProps()} />

      <p className="text-gray-300">
        {isDragActive
          ? "drop file di sini..."
          : "klik atau drag & drop gambar kerja"}
      </p>

      <p className="text-xs text-gray-500 mt-2">
        png / jpg / pdf
      </p>
    </div>
  );
}