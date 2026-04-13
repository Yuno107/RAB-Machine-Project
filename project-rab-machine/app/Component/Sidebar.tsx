"use client";

export default function Sidebar() {
  return (
    <div className="w-16 h-screen bg-[#0b1220] border-r border-gray-800 flex flex-col items-center py-4 space-y-6">
      
      {/* LOGO */}
      <div className="text-green-400 font-bold text-lg">
        R
      </div>

      {/* MENU */}
      <div className="flex flex-col space-y-4 text-gray-400">
        <button className="hover:text-green-400">🏠</button>
        <button className="hover:text-green-400">📁</button>
        <button className="hover:text-green-400">⚙️</button>
      </div>

    </div>
  );
}