import { auth } from "@/auth";
import { db } from "@/lib/db";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { 
  Users, UserCheck, BookOpen, FileText, TrendingUp, Sparkles, ArrowRight
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default async function AdminDashboard() {
  const session = await auth();

  // Fetch stats
  const [studentCount, tutorCount, questionCount, chapterCount, recentAttempts] = await Promise.all([
    db.student.count(),
    db.tutor.count(),
    db.question.count(),
    db.chapter.count(),
    db.attempt.findMany({
      take: 5,
      orderBy: { timestamp: "desc" },
      include: { student: { include: { user: true } } }
    })
  ]);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[#1E3A8A]">
            <Sparkles size={16} className="fill-[#1E3A8A]" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Management Overview</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Admin Console</h2>
          <p className="text-gray-500 font-medium">Welcome back, {session?.user.name}. All systems are active.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link href="/admin/questions">
            <Button variant="outline" className="h-12 px-6 rounded-2xl">Manage Content</Button>
          </Link>
          <Link href="/admin/analytics">
            <Button className="h-12 px-6 rounded-2xl shadow-lg shadow-blue-900/20">View Full Report</Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={studentCount}
          icon={<Users size={24} />}
          color="#1E3A8A"
          trend={{ value: 12, positive: true }}
        />
        <StatCard
          title="Active Tutors"
          value={tutorCount}
          icon={<UserCheck size={24} />}
          color="#F97316"
          trend={{ value: 5, positive: true }}
        />
        <StatCard
          title="Questions Bank"
          value={questionCount}
          icon={<FileText size={24} />}
          color="#10B981"
        />
        <StatCard
          title="Chapters"
          value={chapterCount}
          icon={<BookOpen size={24} />}
          color="#FACC15"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analytics Area */}
        <Card className="lg:col-span-2 p-10 min-h-[400px] flex flex-col items-center justify-center text-center space-y-6">
          <CardHeader className="sr-only">
             <CardTitle>Platform Performance</CardTitle>
          </CardHeader>
          <div className="w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center text-[#1E3A8A] animate-bounce">
             <TrendingUp size={32} />
          </div>
          <div className="space-y-2">
             <h3 className="font-black text-2xl text-gray-900">Active Engagement Analytics</h3>
             <p className="text-gray-400 text-sm max-w-xs mx-auto">Computing real-time data for today's practice sessions...</p>
          </div>
          <div className="flex items-center gap-1.5 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Live System Status</span>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-8">
          <CardHeader className="mb-6 flex items-center justify-between">
            <CardTitle className="text-lg font-black tracking-tight">Recent Practice</CardTitle>
            <Link href="/admin/analytics" className="text-[10px] font-black text-[#1E3A8A] uppercase tracking-widest hover:underline">View All</Link>
          </CardHeader>
          <div className="space-y-6">
            {recentAttempts.map((attempt) => (
              <div key={attempt.id} className="flex gap-4 group cursor-default">
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
                  <Sparkles size={16} className="text-gray-300 group-hover:text-[#1E3A8A] transition-colors" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 leading-tight mb-0.5 truncate">
                    {attempt.student.user.name} answered {attempt.isCorrect ? "Correctly" : "Incorrectly"}
                  </p>
                  <p className="text-[11px] text-gray-400 truncate font-medium">
                    {new Date(attempt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {recentAttempts.length === 0 && (
              <div className="py-12 text-center text-gray-400">
                <p className="text-sm italic font-medium">No recent practice activity.</p>
              </div>
            )}
          </div>
          <div className="mt-8 pt-8 border-t border-gray-50">
            <Link href="/admin/questions">
              <Button variant="outline" className="w-full justify-between group rounded-2xl h-12">
                Manage Question Bank
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
