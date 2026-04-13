"use client";

type Props = {
  progress: number;
  status: string;
  resultText?: string;
};

export default function SystemStatus({ progress, status, resultText }: Props) {
  return (
    <div className="bg-[#111827] p-5 rounded-xl border border-gray-700">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-green-400 text-sm">
          SYSTEM_STATUS: {status.toUpperCase()}
        </p>
        <span className="text-green-400 text-xs">
          {progress}% complete
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-700 rounded mb-4">
        <div
          className="h-2 bg-green-400 rounded transition-all"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Steps */}
      <div className="space-y-2 text-sm">

        {/* STEP 1 */}
        <div className="flex justify-between">
          <span className={progress >= 20 ? "text-green-400" : "text-gray-500"}>
            ✔ upload file
          </span>
          <span className={progress >= 20 ? "text-green-400" : "text-gray-500"}>
            {progress >= 20 ? "success" : "waiting"}
          </span>
        </div>

        {/* STEP 2 */}
        <div className="flex justify-between">
          <span className={progress >= 40 ? "text-yellow-400" : "text-gray-500"}>
            ⏳ agen 1 membaca gambar
          </span>
          <span className={progress >= 40 ? "text-yellow-400" : "text-gray-500"}>
            {progress >= 40 ? "processing..." : "waiting"}
          </span>
        </div>

        {/* STEP 3 */}
        <div className="flex justify-between">
          <span className={progress >= 60 ? "text-yellow-400" : "text-gray-500"}>
            ekstraksi data elemen bangunan
          </span>
          <span className={progress >= 60 ? "text-yellow-400" : "text-gray-500"}>
            {progress >= 60 ? "processing..." : "waiting"}
          </span>
        </div>

        {/* STEP 4 */}
        <div className="flex justify-between">
          <span className={progress >= 80 ? "text-yellow-400" : "text-gray-500"}>
            menyiapkan data untuk agen 2
          </span>
          <span className={progress >= 80 ? "text-yellow-400" : "text-gray-500"}>
            {progress >= 80 ? "processing..." : "waiting"}
          </span>
        </div>
        <div className="bg-[#111827] p-4 rounded-xl border border-gray-700">
          <p className="text-green-400 text-sm">// hasil_ocr</p>

          <div className="mt-2 text-sm text-gray-300 whitespace-pre-wrap max-h-40 overflow-auto">
            {resultText || "belum ada hasil..."}
          </div>
        </div>
      </div>
    </div>
  );
}