"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Circle, ChevronLeft, GraduationCap, BookOpen } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/StatCard";

export default function StudentChecklist() {
  const { studentId } = useParams();
  const router = useRouter();
  const [chapters, setChapters] = useState<any[]>([]);
  const [student, setStudent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    fetchChecklist();
  }, []);

  async function fetchChecklist() {
    try {
      // First fetch student details to verify
      const sRes = await fetch("/api/admin/students"); // Simplified, usually you'd have a specific student endpoint
      const students = await sRes.json();
      const current = students.find((s: any) => s.id === studentId);
      setStudent(current);

      const res = await fetch(`/api/tutor/student-topics?studentId=${studentId}`);
      const data = await res.json();
      setChapters(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function toggleTopic(topicId: string, currentStatus: boolean) {
    setUpdating(topicId);
    try {
      const res = await fetch("/api/tutor/student-topics", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          topicId,
          completed: !currentStatus
        })
      });
      if (res.ok) {
        fetchChecklist();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setUpdating(null);
    }
  }

  if (loading) return <LoadingSpinner size="lg" />;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ChevronLeft size={18} className="mr-1" /> Back
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Topic Checklist</h2>
          <p className="text-gray-500">Student: <span className="text-[#1E3A8A] font-bold">{student?.user.name}</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {chapters.map((chapter) => {
          const completedCount = chapter.topics.filter((t: any) => t.studentTopics[0]?.completedByTutor).length;
          const totalCount = chapter.topics.length;
          const percentage = (completedCount / totalCount) * 100;

          return (
            <Card key={chapter.id} padding="none" className="overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <BookOpen size={20} className="text-[#1E3A8A]" />
                  <h3 className="font-bold text-gray-900">{chapter.name}</h3>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-500">{completedCount}/{totalCount} Topics</span>
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {chapter.topics.map((topic: any) => {
                    const isCompleted = topic.studentTopics[0]?.completedByTutor;
                    const isUpdating = updating === topic.id;

                    return (
                      <button
                        key={topic.id}
                        disabled={isUpdating}
                        onClick={() => toggleTopic(topic.id, isCompleted)}
                        className={`flex items-center gap-3 p-4 rounded-2xl border transition-all text-left group ${
                          isCompleted 
                            ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
                            : "bg-white border-gray-100 text-gray-700 hover:border-[#1E3A8A]/30 hover:bg-blue-50/20"
                        }`}
                      >
                        <div className={`shrink-0 ${isUpdating ? "animate-pulse" : ""}`}>
                          {isCompleted ? (
                            <CheckCircle2 size={22} className="text-emerald-500" />
                          ) : (
                            <Circle size={22} className="text-gray-300 group-hover:text-[#1E3A8A]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm truncate">{topic.name}</p>
                          <p className="text-[10px] uppercase font-bold opacity-50">Topic #{topic.order}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="p-6 bg-[#1E3A8A] rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 text-white text-center md:text-left">
        <div className="flex items-center gap-5">
           <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
             <GraduationCap size={40} className="text-[#FACC15]" />
           </div>
           <div>
             <h4 className="text-xl font-bold italic">Push for Progress!</h4>
             <p className="text-blue-100 text-sm opacity-80">Students can only practice topics you mark as completed here.</p>
           </div>
        </div>
        <div className="flex gap-3">
          <Button variant="accent" onClick={() => router.push("/tutor/students")}>
            Finish Review
          </Button>
        </div>
      </div>
    </div>
  );
}
