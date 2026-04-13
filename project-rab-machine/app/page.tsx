"use client";

import { useState,useEffect } from "react";
import UploadBox from "@/app/Component/UploadBox";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import InfoProject from "@/app/Component/InfoProject";
import SystemStatus from "@/app/Component/SystemStatus";
import Accuracy from "../app/Component/Accuracy";
import Sidebar from "@/app/Component/Sidebar";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [resultText, setResultText] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
  setMounted(true);
}, []);

  // ✅ upload (belum analisis)
  const handleUpload = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("File harus gambar!");
      return;
    }

    setFile(file);
    setPreview(URL.createObjectURL(file));

    setProgress(0);
    setStatus("ready");
  };

  // ✅ analisis jalan pas tombol
  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setStatus("Uploading...");
    setProgress(20);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/ocr", { //  PAKAI API
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("HASIL OCR:", data);

      setStatus("Processing AI...");
      setProgress(70);

      const text = data?.ParsedResults?.[0]?.ParsedText;

      console.log("TEXT:", text);

      setResultText(text);
      setStatus("Done ✅");
      setProgress(100);

    } catch (err) {
      console.error(err);
      setStatus("Error ❌");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-gray-200 flex">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <main className="flex-1 p-6">

        {/* HEADER */}
        <div className="mb-6">
          <p className="text-green-400 text-sm">
            // page_01 - upload_&_analisis
          </p>
          <h1 className="text-3xl font-bold">
            upload gambar kerja
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* LEFT */}
          <div className="bg-[#111827] p-5 rounded-xl border border-gray-700">
            <InfoProject />

            <p className="text-green-400 text-sm mb-4">
              // preview_gambar
            </p>

            <div className="relative bg-black h-125 flex items-center justify-center border border-dashed border-gray-600 rounded overflow-hidden">
              {preview ? (
                <TransformWrapper>
                  <TransformComponent>
                    <img src={preview} className="max-h-full object-contain" />
                  </TransformComponent>
                </TransformWrapper>
              ) : (
                <span className="text-gray-500 text-sm">
                  no preview available
                </span>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">

            <div className="bg-[#111827] p-5 rounded-xl border border-gray-700">
              <p className="text-green-400 text-sm mb-4">
                // upload_gambar_kerja
              </p>

              <UploadBox onFileUpload={handleUpload} />

              {/* STATUS */}
              <SystemStatus progress={progress} status={status} resultText={resultText} />

              {/* TIPS */}
              <Accuracy progress={progress} />
            </div>

            {/* BUTTON */}
            <button
              onClick={handleAnalyze}
              disabled={!mounted || !file || isAnalyzing}
              className={`w-full py-3 rounded-xl font-semibold transition
                ${file
                  ? "bg-green-400 text-black hover:bg-green-300"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
                }`}
            >
              {isAnalyzing ? "processing..." : "[ mulai analisis → ]"}
            </button>

          </div>
        </div>

      </main>
    </div>
  );
}