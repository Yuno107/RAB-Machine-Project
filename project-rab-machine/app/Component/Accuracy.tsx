"use client";

type Props = {
  progress: number;
};

export default function AccuracyTips({ progress }: Props) {
  return (
    <div className="bg-[#111827] p-5 rounded-xl border border-gray-700 space-y-4">
      
      <p className="text-green-400 text-sm">
        // tips_akurasi
      </p>

      <ul className="text-sm text-gray-300 space-y-2">
        <li>✔ gunakan gambar resolusi tinggi</li>
        <li>✔ hindari blur atau miring</li>
        <li>✔ pastikan teks terbaca jelas</li>
        <li>✔ gunakan format PNG/JPG</li>
      </ul>

      {/* indikator dinamis */}
      <div>
        <p className="text-xs text-gray-400 mb-1">akurasi estimasi</p>
        <div className="w-full h-2 bg-gray-700 rounded">
          <div
            className="h-2 bg-green-400 rounded transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

    </div>
  );
}