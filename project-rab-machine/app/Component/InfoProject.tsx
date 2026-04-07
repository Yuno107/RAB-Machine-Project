"use client";

import { useState } from "react";

export default function InfoProject() {
  const [namaProject, setNamaProject] = useState("");
  const [kota, setKota] = useState("");
  const [jenis, setJenis] = useState("");

  return (
    <div className="space-y-4">
      <p className="text-green-400 text-sm">// info_project</p>

      <div className="space-y-3">
        <input
          value={namaProject}
          onChange={(e) => setNamaProject(e.target.value)}
          placeholder="masukkan nama project..."
          className="w-full p-2 rounded bg-[#0b1220] border border-gray-600 text-sm focus:outline-none focus:border-green-400"
        />

        <select
          value={kota}
          onChange={(e) => setKota(e.target.value)}
          className="w-full p-2 rounded bg-[#0b1220] border border-gray-600 text-sm focus:outline-none focus:border-green-400"
        >
          <option value="">pilih kota</option>
          <option value="bandung">kota bandung</option>
          <option value="jakarta">jakarta</option>
        </select>

        <select
          value={jenis}
          onChange={(e) => setJenis(e.target.value)}
          className="w-full p-2 rounded bg-[#0b1220] border border-gray-600 text-sm focus:outline-none focus:border-green-400"
        >
          <option value="">jenis gambar kerja</option>
          <option value="arsitektur">arsitektur (denah & tampak)</option>
          <option value="struktur">struktur</option>
        </select>
      </div>
    </div>
  );
}