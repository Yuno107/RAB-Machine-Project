"use client";

import { useState } from "react";
import UploadBox from "@/app/Component/UploadBox";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import InfoProject from "@/app/Component/InfoProject";
import SystemStatus from "@/app/Component/Accuracy";
import AccuracyTips from "@/app/Component/SystemStatus";
import Sidebar from "@/app/Component/Sidebar";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleUpload = (file: File) => {
    setFile(file);

    if (file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    } else {
      setPreview(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-gray-200 p-6">
      {/* SIDEBAR */}
      <Sidebar />
      {/* MAIN CONTENT */}
      <main className="flex-1 p-6">
        
      </main>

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
          <InfoProject />
          <p className="text-green-400 text-sm mb-4">
            // preview_gambar
          </p>

          <div className="relative bg-black h-[500px] flex items-center justify-center border border-dashed border-gray-600 rounded overflow-hidden">
            {preview ? (
              <TransformWrapper minScale={0.5} maxScale={5}>
                {(utils: any) => {
                  const { zoomIn, zoomOut, resetTransform } = utils;

                  return (
                    <>
                      <div className="absolute top-2 left-2 z-10 space-x-2">
                        <button onClick={() => zoomIn()} className="bg-white text-black px-2 rounded">+</button>
                        <button onClick={() => zoomOut()} className="bg-white text-black px-2 rounded">-</button>
                        <button onClick={() => resetTransform()} className="bg-white text-black px-2 rounded">reset</button>
                      </div>

                      <TransformComponent>
                        <img src={preview} className="max-h-full object-contain" />
                      </TransformComponent>
                    </>
                  );
                }}
              </TransformWrapper>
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
            {/* SYSTEM STATUS */}
            <SystemStatus />
            {/* TIPS AKURASI*/}
            <AccuracyTips />
          </div>

          {/* Button */}
          <button
            disabled={!!file}
            className={`w-full py-3 rounded-xl font-semibold transition
              ${file
                ? "bg-green-400 text-black hover:bg-green-300"
                : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}>
            [ mulai analisis → ]
          </button>
        </div>
      </div>
    </div>
  );
}