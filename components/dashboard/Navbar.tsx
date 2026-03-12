"use client";
import { Bell, Search, Settings, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  title: string;
  userName: string;
  role: string;
}

export function Navbar({ title, userName, role }: NavbarProps) {
  return (
    <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-30">
      {/* Page Title / Mobile Spacer */}
      <div className="flex items-center gap-6">
        <div className="lg:hidden w-12" /> {/* Spacer for mobile menu icon */}
        <div className="hidden sm:block">
          <h1 className="text-xl font-black text-gray-900 tracking-tight">{title}</h1>
        </div>
      </div>

      {/* Global Search */}
      <div className="hidden md:flex items-center flex-1 max-w-lg px-8">
        <div className="relative w-full group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search size={16} className="text-gray-400 group-focus-within:text-[#1E3A8A] transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search resources, students, or questions..."
            className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-12 pr-4 text-sm font-medium text-gray-700 focus:bg-white focus:ring-4 focus:ring-blue-50 focus:shadow-sm transition-all outline-none placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Actions & User */}
      <div className="flex items-center gap-2 sm:gap-6">
        <div className="flex items-center gap-1 sm:gap-2 pr-2 sm:pr-6 border-r border-gray-100">
           <button className="p-3 text-gray-400 hover:text-[#1E3A8A] hover:bg-gray-50 rounded-xl transition-all relative">
             <Bell size={20} />
             <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white ring-2 ring-red-500/20" />
           </button>
           <button className="p-3 text-gray-400 hover:text-[#1E3A8A] hover:bg-gray-50 rounded-xl transition-all">
             <Settings size={20} />
           </button>
        </div>

        <button className="flex items-center gap-3 pl-2 sm:pl-0 p-1 pr-4 rounded-2xl hover:bg-gray-50 transition-all active:scale-95 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-900/10">
            {userName?.[0]?.toUpperCase() ?? "U"}
          </div>
          <div className="hidden sm:flex flex-col items-start">
            <p className="text-xs font-black text-gray-900 leading-none">{userName}</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{role}</p>
          </div>
          <ChevronDown size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
        </button>
      </div>
    </header>
  );
}
