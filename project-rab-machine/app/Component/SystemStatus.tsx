"use client";

export default function SystemStatus() {
  return (
    <div className="bg-[#111827] p-5 rounded-xl border border-gray-700">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-green-400 text-sm">
          SYSTEM_STATUS: SCANNING_LAYERS
        </p>
        <span className="text-green-400 text-xs">
          45% complete
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-700 rounded mb-4">
        <div className="h-2 bg-green-400 rounded w-[45%]"></div>
      </div>

      {/* Steps */}
      <div className="space-y-2 text-sm">
        
        <div className="flex justify-between">
          <span className="text-green-400">✔ upload file</span>
          <span className="text-green-400">success</span>
        </div>

        <div className="flex justify-between">
          <span className="text-yellow-400">⏳ agen 1 membaca gambar</span>
          <span className="text-yellow-400">processing...</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">ekstraksi data elemen bangunan</span>
          <span className="text-gray-500">waiting</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">menyiapkan data untuk agen 2</span>
          <span className="text-gray-500">waiting</span>
        </div>

      </div>
    </div>
  );
}