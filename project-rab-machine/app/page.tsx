"use client";

import { useState } from "react";
import UploadBox from "@/app/Component/UploadBox";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleUpload = (file: File) => {
    setFile(file);

    // preview image
    if (file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    } else {
      setPreview(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#0b1220] text-gray-200 p-6">

      {/* Header */}
      <div className="mb-6">
        <p className="text-green-400 text-sm">
          // page_01 - upload_&_analisis
        </p>
        <h1 className="text-3xl font-bold">
          upload gambar kerja
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {/* LEFT PANEL */}
        <div className="bg-[#111827] p-5 rounded-xl border border-gray-700">
          <p className="text-green-400 text-sm mb-4">
            // preview_gambar
          </p>

          <div className="bg-black h-64 flex items-center justify-center border border-dashed border-gray-600 rounded">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="max-h-full object-contain"
              />
            ) : (
              <span className="text-gray-500 text-sm">
                no preview available
              </span>
            )}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-6">

          {/* Upload */}
          <div className="bg-[#111827] p-5 rounded-xl border border-gray-700">
            <p className="text-green-400 text-sm mb-4">
              // upload_gambar_kerja
            </p>

            <UploadBox onFileUpload={handleUpload} />
          </div>

          {/* Button */}
          <button
            disabled={!file}
            className={`w-full py-3 rounded-xl font-semibold transition
            ${file
              ? "bg-green-400 text-black hover:bg-green-300"
              : "bg-gray-600 text-gray-400 cursor-not-allowed"
            }`}
          >
            [ mulai analisis → ]
          </button>

        </div>
      </div>
    </main>
  );
}