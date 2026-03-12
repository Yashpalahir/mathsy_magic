import { auth } from "@/auth";
import { db } from "@/lib/db";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Users, BookCheck, Clock, Award, Sparkles, ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default async function TutorDashboard() {
  const session = await auth();
  const tutorId = (await db.tutor.findUnique({ where: { userId: session?.user.id } }))?.id;

  const [studentCount, completedTopicCount] = await Promise.all([
    db.student.count({ where: { tutorId } }),
    db.studentTopic.count({
      where: {
        student: { tutorId },
        completedByTutor: true
      }
    })
  ]);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[#F97316]">
            <Sparkles size={16} className="fill-[#F97316]" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1E3A8A]">Tutor Overview</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Tutor Console</h2>
          <p className="text-gray-500 font-medium">Hello, {session?.user.name}. View your assigned students and their progress.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link href="/tutor/students">
            <Button className="h-12 px-6 rounded-2xl shadow-lg shadow-orange-600/10 bg-[#F97316] hover:bg-[#EA6C0A]">My Students</Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Assigned Students"
          value={studentCount}
          icon={<Users size={24} />}
          color="#1E3A8A"
        />
        <StatCard
          title="Topics Completed"
          value={completedTopicCount}
          icon={<BookCheck size={24} />}
          color="#10B981"
          subtitle="Total milestones reached"
        />
        <StatCard
          title="Avg. Daily Active"
          value="8"
          icon={<Clock size={24} />}
          color="#F97316"
          trend={{ value: 15, positive: true }}
        />
        <StatCard
          title="Top Performer"
          value="Aman"
          icon={<Award size={24} />}
          color="#FACC15"
          subtitle="Highest accuracy this week"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Student Performance Matrix */}
        <Card className="lg:col-span-2 p-10 min-h-[400px] flex flex-col items-center justify-center text-center space-y-6">
           <div className="w-20 h-20 rounded-3xl bg-orange-50 flex items-center justify-center text-[#F97316] animate-pulse">
              <TrendingUp size={32} />
           </div>
           <div className="space-y-2">
              <h3 className="font-black text-2xl text-gray-900">Student Progress Matrix</h3>
              <p className="text-gray-400 text-sm max-w-xs mx-auto">Visualizing student accuracy vs. completion rates across topics.</p>
           </div>
           <div className="flex items-center gap-1.5 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
             <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Feature coming soon</span>
          </div>
        </Card>

        {/* Quick Actions / Activity */}
        <Card className="p-8">
          <CardHeader className="mb-8">
            <CardTitle className="text-xl font-black tracking-tight">Class Overview</CardTitle>
          </CardHeader>
          <div className="space-y-6 flex-1">
             <div className="p-5 bg-gray-50 rounded-[2rem] border border-gray-100 group hover:border-blue-100 hover:bg-white transition-all">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Today's Focus</p>
                <p className="text-sm font-bold text-gray-900 leading-tight">Review: Quadratic Equations</p>
                <div className="mt-3 flex items-center gap-2">
                   <div className="flex -space-x-2">
                      {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-blue-100" />)}
                   </div>
                   <span className="text-[10px] font-bold text-gray-400">12 students struggling</span>
                </div>
             </div>
             
             <div className="p-5 bg-gray-50 rounded-[2rem] border border-gray-100 group hover:border-orange-100 hover:bg-white transition-all">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Recent Milestone</p>
                <p className="text-sm font-bold text-gray-900 leading-tight">Sneha completed Integration</p>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                   <Award size={14} />
                   <span>Certificate Issued</span>
                </div>
             </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-100">
             <Link href="/tutor/students">
               <Button variant="outline" className="w-full justify-between h-12 rounded-2xl group">
                 View Student Details
                 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
               </Button>
             </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
