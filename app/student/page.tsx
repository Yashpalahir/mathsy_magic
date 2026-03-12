import { auth } from "@/auth";
import { db } from "@/lib/db";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Target, Zap, BookCheck, TrendingUp, Trophy, ArrowRight, Award, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default async function StudentDashboard() {
  const session = await auth();
  const student = await db.student.findUnique({
    where: { userId: session?.user.id },
    include: {
      attempts: {
        take: 5,
        orderBy: { timestamp: "desc" },
        include: { question: { include: { topic: true } } }
      }
    }
  });

  // Calculate mastery count
  const masteryCount = await db.studentTopic.count({
    where: { studentId: student?.id, completedByTutor: true }
  });

  // Simplified accuracy calculation
  const attempts = await db.attempt.findMany({
    where: { studentId: student?.id }
  });
  
  const correctCount = attempts.filter(a => a.isCorrect).length;
  const overallAccuracy = attempts.length > 0 ? (correctCount / attempts.length) * 100 : 0;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-blue-600">
            <Sparkles size={16} className="fill-blue-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-900">Learning Journey</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Welcome back, {session?.user.name}!</h2>
          <p className="text-gray-500 font-medium">Ready to master more mathematics today?</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link href="/student/practice">
            <Button size="lg" className="h-14 px-8 rounded-2xl shadow-xl shadow-blue-900/20 group">
              Start Practice
              <Zap size={18} className="ml-2 fill-white group-hover:scale-125 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Overall Accuracy"
          value={`${overallAccuracy.toFixed(1)}%`}
          icon={<Target size={24} />}
          color="#1E3A8A"
          trend={{ value: 4, positive: true }}
        />
        <StatCard
          title="Streaks"
          value="5 days"
          icon={<Zap size={24} />}
          color="#F97316"
          subtitle="Keep it up!"
        />
        <StatCard
          title="Topics Mastered"
          value={masteryCount}
          icon={<BookCheck size={24} />}
          color="#10B981"
        />
        <StatCard
          title="Rank"
          value="#12"
          icon={<Trophy size={24} />}
          color="#FACC15"
          subtitle="Top 5% of class"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Attempts Area */}
        <Card className="lg:col-span-2 p-10 flex flex-col">
          <CardHeader className="mb-8 flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl font-black tracking-tight">Recent Activity</CardTitle>
              <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest leading-none">Your last 5 attempts</p>
            </div>
            <Link href="/student/analytics" className="text-[10px] font-black text-[#1E3A8A] uppercase tracking-widest hover:underline">View Progress</Link>
          </CardHeader>
          
          <div className="space-y-4 flex-1">
            {student?.attempts.map((attempt) => (
              <div key={attempt.id} className="flex items-center gap-6 p-5 rounded-3xl bg-gray-50 border border-gray-100/50 group hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all duration-300">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                  attempt.isCorrect ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
                )}>
                  {attempt.isCorrect ? <Award size={24} /> : <Zap size={24} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-black text-gray-900 truncate">{attempt.question.topic.name}</p>
                  <p className="text-[11px] text-gray-400 font-medium">Difficulty: {attempt.question.difficulty || "Medium"}</p>
                </div>
                <div className="text-right">
                  <p className={cn("text-sm font-black", attempt.isCorrect ? "text-emerald-600" : "text-red-500")}>
                    {attempt.isCorrect ? "Correct" : "Wrong"}
                  </p>
                  <p className="text-[10px] text-gray-300 font-bold uppercase">{new Date(attempt.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
            {(!student?.attempts || student.attempts.length === 0) && (
               <div className="h-full flex flex-col items-center justify-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center text-gray-200">
                    <Zap size={32} />
                  </div>
                  <p className="text-gray-400 font-medium">No attempts yet. Start practicing!</p>
               </div>
            )}
          </div>
        </Card>

        {/* Motivational Sidebar */}
        <div className="space-y-8">
           <Card className="p-8 bg-gradient-to-br from-[#1E3A8A] to-blue-900 border-none text-white overflow-hidden relative group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10 space-y-6">
                 <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <TrendingUp size={24} className="text-[#FACC15]" />
                 </div>
                 <div className="space-y-2">
                    <h3 className="font-black text-xl leading-tight">Weekly Goal: Master Algebra</h3>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-[#FACC15] w-[65%] rounded-full shadow-[0_0_12px_rgba(250,204,21,0.5)]" />
                    </div>
                    <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mt-2">65% Progress • 3 topics to go</p>
                 </div>
                 <Button className="w-full bg-white text-[#1E3A8A] hover:bg-blue-50 border-none rounded-2xl h-12">Continue Goal</Button>
              </div>
           </Card>

           <Card className="p-8 border-dashed border-2 flex flex-col items-center text-center space-y-4 hover:border-blue-200 hover:bg-blue-50/10 transition-all cursor-default group">
              <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-white transition-colors">
                 <Target size={28} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
              </div>
              <div>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Recommended for you</p>
                 <p className="text-sm font-bold text-gray-700">Calculus Basics</p>
              </div>
              <Link href="/student/practice" className="w-full">
                <Button variant="outline" className="w-full rounded-2xl h-11 text-xs">Explore Topic</Button>
              </Link>
           </Card>
        </div>
      </div>
    </div>
  );
}
