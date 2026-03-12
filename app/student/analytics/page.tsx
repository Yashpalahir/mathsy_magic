"use client";
import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, AreaChart, Area
} from "recharts";
import { Target, Zap, TrendingUp, History, Sparkles, Trophy } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/StatCard";
import { cn } from "@/lib/utils";

const customTooltipStyle = {
  borderRadius: "1.5rem",
  border: "none",
  boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)",
  padding: "16px",
  fontSize: "12px",
  fontWeight: 800,
  backgroundColor: "white",
};

export default function StudentAnalytics() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/student/analytics")
      .then(r => {
        if (!r.ok) throw new Error("Unauthorized");
        return r.json();
      })
      .then(d => { setData(d); setLoading(false); })
      .catch(e => {
        console.error("Analytics fetch failed:", e);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner size="lg" />;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-blue-600">
          <Sparkles size={16} className="fill-blue-600" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-900">Performance Report</span>
        </div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Your Insights</h2>
        <p className="text-gray-500 font-medium">Analyze your strengths and areas for improvement.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Overall Accuracy" value={`${data?.overallAccuracy?.toFixed(1) || 0}%`} icon={<Target size={24} />} color="#1E3A8A" trend={{ value: 4, positive: true }} />
        <StatCard title="Total Solved" value={data?.totalSolved || 0} icon={<Zap size={24} />} color="#F97316" />
        <StatCard title="Success Rate" value="High" icon={<TrendingUp size={24} />} color="#10B981" subtitle="Algebra master" />
        <StatCard title="Study Hours" value="12.5h" icon={<History size={24} />} color="#FACC15" subtitle="This month" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-10 border-none shadow-smooth flex flex-col h-[450px]">
          <CardHeader className="mb-10 block space-y-1">
            <CardTitle className="text-xl">Daily Progress</CardTitle>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Questions Solved</p>
          </CardHeader>
          <div className="flex-1 w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.dailyProgress}>
                <defs>
                  <linearGradient id="colorQs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#94A3B8", fontWeight: 700 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#94A3B8", fontWeight: 700 }} dx={-10} />
                <Tooltip contentStyle={customTooltipStyle} cursor={{ stroke: '#1E3A8A', strokeWidth: 2, strokeDasharray: '4 4' }} />
                <Area type="monotone" dataKey="questions" stroke="#1E3A8A" strokeWidth={4} fillOpacity={1} fill="url(#colorQs)" animationDuration={2000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-10 border-none shadow-smooth flex flex-col h-[450px]">
          <CardHeader className="mb-10 block space-y-1">
            <CardTitle className="text-xl">Accuracy by Difficulty</CardTitle>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Percentage achieved</p>
          </CardHeader>
          <div className="flex-1 w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.difficultyStats} barGap={12}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#94A3B8", fontWeight: 700 }} dy={10} />
                <YAxis unit="%" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#94A3B8", fontWeight: 700 }} dx={-10} />
                <Tooltip cursor={{ fill: 'rgba(30,58,138,0.03)', radius: 12 }} contentStyle={customTooltipStyle} />
                <Bar dataKey="accuracy" radius={[12, 12, 0, 0]} animationDuration={2500}>
                  {data?.difficultyStats?.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Topics Proficiency Matrix */}
      <Card className="border-none shadow-smooth overflow-hidden p-0">
        <div className="p-10 border-b border-gray-50 flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-black text-2xl text-gray-900 tracking-tight">Mastery Leaderboard</h3>
            <p className="text-gray-400 text-sm font-medium">Your accuracy across active curriculum topics</p>
          </div>
           <div className="px-5 py-2.5 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-2">
             <Trophy size={16} className="text-[#FACC15]" />
             <span className="text-xs font-black text-gray-700 uppercase tracking-widest">Top Percentile</span>
          </div>
        </div>
        <div className="overflow-x-auto">
           <table className="w-full text-left">
             <thead className="bg-[#F9FAFB]/50">
               <tr>
                 <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Topic</th>
                 <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Mastery Level</th>
                 <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-center">Attempts</th>
                 <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Progress</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-50">
                {(data?.masteryLeaderboard || [
                  { name: "Algebra: Linear Equations", acc: 92, vol: 45, status: "Mastered", color: "bg-emerald-500" },
                  { name: "Algebra: Quadratic Systems", acc: 78, vol: 32, status: "Fluent", color: "bg-blue-500" },
                  { name: "Trigonometry: Ratios", acc: 45, vol: 18, status: "Rising", color: "bg-orange-500" },
                ]).map((row: any, i: number) => (
                  <tr key={i} className="group hover:bg-gray-50/50 transition-colors">
                    <td className="px-10 py-6">
                       <span className="font-black text-gray-900 group-hover:text-blue-900 transition-colors">{row.name}</span>
                    </td>
                    <td className="px-10 py-6">
                       <div className="flex items-center gap-3">
                          <div className={cn("w-2 h-2 rounded-full", row.color.replace('bg-', 'text-').replace('500', '400'))} />
                          <span className="text-xs font-black text-gray-500 uppercase tracking-widest">{row.status}</span>
                       </div>
                    </td>
                    <td className="px-10 py-6 text-center font-bold text-sm text-gray-400">{row.vol}</td>
                    <td className="px-10 py-6">
                      <div className="flex items-center justify-end gap-5">
                         <div className="w-32 h-2.5 bg-gray-100 rounded-full overflow-hidden p-0.5">
                            <div 
                              className={cn("h-full rounded-full transition-all duration-1000", row.color)}
                              style={{ width: `${row.acc}%` }}
                            />
                         </div>
                         <span className="text-sm font-black text-gray-700 min-w-[3rem] text-right">{row.acc}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
             </tbody>
           </table>
        </div>
      </Card>
    </div>
  );
}
