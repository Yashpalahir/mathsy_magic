"use client";
import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Cell, AreaChart, Area
} from "recharts";
import { TrendingUp, Users, Target, Activity, Sparkles } from "lucide-react";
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

export default function AdminAnalytics() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then(r => {
        if (!r.ok) throw new Error("Unauthorized");
        return r.json();
      })
      .then(d => { setData(d); setLoading(false); })
      .catch(e => {
        console.error("Admin analytics fetch failed:", e);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner size="lg" />;

  const dummyChartData = [
    { name: "Mon", attempts: 120, accuracy: 65 },
    { name: "Tue", attempts: 210, accuracy: 72 },
    { name: "Wed", attempts: 180, accuracy: 68 },
    { name: "Thu", attempts: 250, accuracy: 75 },
    { name: "Fri", attempts: 320, accuracy: 80 },
    { name: "Sat", attempts: 410, accuracy: 78 },
    { name: "Sun", attempts: 380, accuracy: 82 },
  ];

  const difficultyData = [
    { name: "Easy", value: 85, color: "#10B981" },
    { name: "Medium", value: 62, color: "#F97316" },
    { name: "Hard", value: 35, color: "#EF4444" },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-blue-600">
          <Sparkles size={16} className="fill-blue-600" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-900">Platform Insights</span>
        </div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Institutional Analytics</h2>
        <p className="text-gray-500 font-medium">Comprehensive view of institutional performance and student activity</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Overall Accuracy" value={`${data?.platformAccuracy?.toFixed(1)}%`} icon={<Target size={24} />} color="#1E3A8A" trend={{ value: 4, positive: true }} />
        <StatCard title="Daily Practice" value="2,450" icon={<Activity size={24} />} color="#F97316" trend={{ value: 18, positive: true }} />
        <StatCard title="Active Students" value="842" icon={<Users size={24} />} color="#10B981" />
        <StatCard title="Avg. Solve Time" value="4.2m" icon={<TrendingUp size={24} />} color="#FACC15" />
      </div>

      {/* Chart Rows */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-10 border-none shadow-smooth h-[450px] flex flex-col">
          <CardHeader className="mb-10 block space-y-1">
            <CardTitle className="text-xl tracking-tight">Daily Practice Activity</CardTitle>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Total Platform Attempts</p>
          </CardHeader>
          <div className="flex-1 w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dummyChartData}>
                <defs>
                   <linearGradient id="colorAttempts" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.1}/>
                     <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0}/>
                   </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#9CA3AF", fontWeight: 800 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#9CA3AF", fontWeight: 800 }} dx={-10} />
                <Tooltip contentStyle={customTooltipStyle} cursor={{ stroke: '#1E3A8A', strokeWidth: 2, strokeDasharray: '4 4' }} />
                <Area type="monotone" dataKey="attempts" stroke="#1E3A8A" strokeWidth={4} fillOpacity={1} fill="url(#colorAttempts)" animationDuration={2000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-10 border-none shadow-smooth h-[450px] flex flex-col">
          <CardHeader className="mb-10 block space-y-1">
            <CardTitle className="text-xl tracking-tight">Accuracy by Difficulty</CardTitle>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Institutional proficiency levels</p>
          </CardHeader>
          <div className="flex-1 w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={difficultyData} layout="vertical" barSize={32}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b", fontWeight: 800 }} width={80} />
                <Tooltip cursor={{ fill: 'rgba(30,58,138,0.02)', radius: 12 }} contentStyle={customTooltipStyle} />
                <Bar dataKey="value" radius={[0, 12, 12, 0]} animationDuration={2500}>
                  {difficultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-10 border-none shadow-smooth">
           <CardHeader className="mb-10">
            <CardTitle className="text-xl tracking-tight">Topic Performance Matrix</CardTitle>
          </CardHeader>
          <div className="h-64 flex flex-col items-center justify-center bg-gray-50/50 rounded-[2.5rem] border border-dashed border-gray-100 text-center space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-blue-50 flex items-center justify-center text-[#1E3A8A] animate-pulse">
               <TrendingUp size={28} />
            </div>
            <div className="space-y-1">
               <p className="font-black text-gray-900 tracking-tight text-lg">Heatmap Visualization</p>
               <p className="text-gray-400 text-sm italic font-medium">Topic-wise success rates across student demographics coming soon.</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-10 border-none shadow-smooth flex flex-col items-center justify-center text-center space-y-6">
           <div className="w-20 h-20 rounded-[2.5rem] bg-orange-50 border border-orange-100 flex items-center justify-center text-[#F97316]">
              <Users size={32} />
           </div>
           <div className="space-y-2">
              <CardTitle className="text-xl">Enrollment Growth</CardTitle>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">Tracking institutional expansion over the current academic quarter.</p>
           </div>
           <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#F97316] to-[#FACC15] w-[75%] rounded-full" />
           </div>
           <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">+15% Retention rate</p>
        </Card>
      </div>
    </div>
  );
}
