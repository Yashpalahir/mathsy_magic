"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Users, UserCheck, BookOpen, FileText,
  BarChart2, LogOut, X, Menu, GraduationCap, TrendingUp,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const adminNav: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/admin/students", label: "Students", icon: <Users size={18} /> },
  { href: "/admin/tutors", label: "Tutors", icon: <UserCheck size={18} /> },
  { href: "/admin/chapters", label: "Chapters", icon: <BookOpen size={18} /> },
  { href: "/admin/topics", label: "Topics", icon: <BookOpen size={18} /> },
  { href: "/admin/questions", label: "Questions", icon: <FileText size={18} /> },
  { href: "/admin/analytics", label: "Analytics", icon: <BarChart2 size={18} /> },
];

const tutorNav: NavItem[] = [
  { href: "/tutor", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/tutor/students", label: "My Students", icon: <Users size={18} /> },
];

const studentNav: NavItem[] = [
  { href: "/student", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/student/practice", label: "Smart Practice", icon: <TrendingUp size={18} /> },
  { href: "/student/topics", label: "All Topics", icon: <BookOpen size={18} /> },
  { href: "/student/analytics", label: "Analytics", icon: <BarChart2 size={18} /> },
];

interface SidebarProps {
  role: string;
  userName: string;
  userEmail?: string;
}

export function Sidebar({ role, userName, userEmail }: SidebarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Normalize role and select nav items
  const normalizedRole = role.toLowerCase();
  const navItems = normalizedRole === "admin" ? adminNav : normalizedRole === "tutor" ? tutorNav : studentNav;

  const roleColors = {
    admin: { badge: "bg-blue-600", accent: "text-blue-600" },
    tutor: { badge: "bg-[#F97316]", accent: "text-[#F97316]" },
    student: { badge: "bg-emerald-500", accent: "text-emerald-500" },
  };

  const currentRoleColor = roleColors[normalizedRole as keyof typeof roleColors] || roleColors.student;

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-6 left-6 z-50 p-3 bg-white rounded-xl border border-gray-100 shadow-premium text-[#1E3A8A] hover:bg-gray-50 transition-all active:scale-95"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-72 bg-[#F9FAFB] border-r border-[#E5E7EB] z-45 transition-all duration-500 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-8 pb-4">
            <Link 
              href="/" 
              className="group flex items-center gap-3 active:scale-95 transition-transform"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-12 h-12 bg-[#1E3A8A] rounded-2xl flex items-center justify-center text-white shadow-premium group-hover:rotate-6 transition-transform duration-300">
                <GraduationCap size={26} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-gray-900 tracking-tighter leading-none">Mathsy</span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316] mt-1">Platform</span>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-8 space-y-1.5 overflow-y-auto custom-scrollbar">
            <div className="px-4 mb-4">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Menu</span>
            </div>
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-200 group relative",
                    isActive
                      ? "bg-[#1E3A8A] text-white shadow-lg shadow-blue-900/20"
                      : "text-gray-500 hover:bg-white hover:text-[#1E3A8A] hover:shadow-sm"
                  )}
                >
                  <div className={cn(
                    "transition-transform group-hover:scale-110",
                    isActive ? "text-white" : "text-gray-400 group-hover:text-[#1E3A8A]"
                  )}>
                    {item.icon}
                  </div>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User Profile & Footer */}
          <div className="p-4 mt-auto">
             <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-sm mb-4">
               <div className="flex items-center gap-3">
                 <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white font-black shadow-sm", currentRoleColor.badge)}>
                   {userName?.[0]?.toUpperCase() ?? "U"}
                 </div>
                 <div className="min-w-0">
                   <p className="text-gray-900 text-xs font-black truncate leading-tight">{userName}</p>
                   <p className={cn("text-[9px] font-black uppercase tracking-widest mt-0.5", currentRoleColor.accent)}>{role}</p>
                 </div>
               </div>
             </div>

            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="flex items-center gap-3.5 w-full px-4 py-4 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all active:scale-95 group"
            >
              <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
