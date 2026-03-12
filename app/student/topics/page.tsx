"use client";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { BookOpen, CheckCircle2, Lock, Sparkles, ChevronRight, GraduationCap } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/StatCard";
import { cn } from "@/lib/utils";

export default function StudentTopicsPage() {
  const [chapters, setChapters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/tutor/student-topics?studentId=self") 
      .then(r => {
        if (!r.ok) throw new Error("Unauthorized");
        return r.json();
      })
      .then(d => { setChapters(d); setLoading(false); })
      .catch(e => {
        console.error("Topics fetch failed:", e);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-32 space-y-4">
      <LoadingSpinner size="lg" />
      <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest animate-pulse">Loading Curriculum...</p>
    </div>
  );

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-blue-600">
          <Sparkles size={16} className="fill-blue-600" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-900">Education Track</span>
        </div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Your Curriculum</h2>
        <p className="text-gray-500 font-medium">Track and browse through topics unlocked by your tutor.</p>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {chapters.map((chapter) => (
          <div key={chapter.id} className="space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#1E3A8A]">
                    <BookOpen size={20} />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight">{chapter.name}</h3>
               </div>
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{chapter.topics.length} Topics</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {chapter.topics.map((topic: any) => {
                const isCompleted = topic.studentTopics[0]?.completedByTutor;

                return (
                  <Card
                    key={topic.id}
                    hover
                    className={cn(
                      "p-6 border-none flex items-center justify-between group",
                      isCompleted 
                        ? "bg-white shadow-smooth" 
                        : "bg-gray-50/50 shadow-none opacity-60 border-dashed border-2 border-gray-100"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:-rotate-3",
                        isCompleted ? "bg-emerald-50 text-emerald-600 shadow-sm" : "bg-white border border-gray-100 text-gray-300"
                      )}>
                        {isCompleted ? <CheckCircle2 size={24} /> : <Lock size={20} />}
                      </div>
                      <div className="space-y-0.5">
                        <p className={cn("font-black text-sm group-hover:text-[#1E3A8A] transition-colors", isCompleted ? "text-gray-900" : "text-gray-400")}>
                          {topic.name}
                        </p>
                        <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">
                          {isCompleted ? "Unlocked for practice" : "Locked by tutor"}
                        </p>
                      </div>
                    </div>
                    {isCompleted && (
                       <div className="p-2 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:text-[#1E3A8A] transition-all">
                          <ChevronRight size={18} />
                       </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
        
        {chapters.length === 0 && (
           <div className="flex flex-col items-center justify-center py-24 text-center space-y-6 bg-white rounded-[3rem] border border-dashed border-gray-200">
              <div className="w-20 h-20 rounded-[2.5rem] bg-gray-50 flex items-center justify-center text-gray-200">
                 <GraduationCap size={40} />
              </div>
              <div className="space-y-2">
                 <p className="text-xl font-black text-gray-900 tracking-tight">No Curriculum Assigned</p>
                 <p className="text-gray-400 text-sm max-w-xs mx-auto">Your tutor hasn't assigned any chapters to your learning path yet.</p>
              </div>
           </div>
        )}
      </div>
    </div>
  );
}
