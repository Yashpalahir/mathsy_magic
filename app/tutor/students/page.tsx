"use client";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Search, Mail, GraduationCap, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { LoadingSpinner } from "@/components/ui/StatCard";

const avatarGradients = [
  "from-blue-500 to-indigo-600",
  "from-orange-400 to-rose-500",
  "from-emerald-400 to-teal-500",
  "from-violet-500 to-purple-600",
  "from-amber-400 to-orange-500",
  "from-pink-400 to-rose-500",
];

export default function MyStudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/tutor/students")
      .then(r => r.json())
      .then(d => { setStudents(d); setLoading(false); });
  }, []);

  const filtered = students.filter(s => 
    s.user.name.toLowerCase().includes(search.toLowerCase()) || 
    s.user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-[#F97316]">
          <Sparkles size={16} className="fill-[#F97316]" />
          <span className="text-xs font-black uppercase tracking-[0.2em] text-[#1E3A8A]">Tutor</span>
        </div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">My Students</h2>
        <p className="text-gray-500 font-medium">View and manage the progress of students assigned to you.</p>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-smooth focus-within:ring-4 focus-within:ring-blue-50 focus-within:border-blue-100 transition-all">
        <Search size={18} className="text-gray-400 ml-1 shrink-0" />
        <input 
          type="text" 
          placeholder="Search by student name or email..." 
          className="flex-1 bg-transparent border-none focus:ring-0 outline-none text-sm font-medium text-gray-700 placeholder:text-gray-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? <LoadingSpinner size="lg" /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((student, idx) => (
            <Card key={student.id} className="shadow-smooth border-none hover:shadow-lg hover:shadow-blue-900/5 hover:-translate-y-0.5 transition-all duration-300 flex flex-col p-7">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatarGradients[idx % avatarGradients.length]} flex items-center justify-center text-white font-black text-xl shadow-md shrink-0`}>
                  {student.user.name[0].toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-gray-900 leading-tight truncate">{student.user.name}</h3>
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs mt-1">
                    <Mail size={11} />
                    <span className="truncate font-medium">{student.user.email}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex-grow space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm p-3 bg-gray-50 rounded-xl">
                  <span className="text-gray-500 font-medium">Total Attempts</span>
                  <span className="font-black text-gray-900">{student._count.attempts}</span>
                </div>
                <div className="flex items-center justify-between text-sm p-3 bg-gray-50 rounded-xl">
                  <span className="text-gray-500 font-medium">Enrolled</span>
                  <span className="font-bold text-gray-700">{new Date(student.enrolledAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric"})}</span>
                </div>
              </div>

              <div className="pt-5 border-t border-gray-100">
                 <Link href={`/tutor/students/${student.id}`} className="block">
                   <Button className="w-full rounded-xl" variant="outline">
                     View Topic Checklist <ArrowRight size={16} className="ml-2" />
                   </Button>
                 </Link>
              </div>
            </Card>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full py-20 text-center bg-white border border-dashed border-gray-200 rounded-3xl">
              <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-4">
                <GraduationCap size={28} className="text-gray-200" />
              </div>
              <p className="text-gray-400 font-bold text-sm">No students found</p>
              <p className="text-gray-300 text-xs mt-1">Try a different search query.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
