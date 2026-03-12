"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  Brain,
  BarChart3,
  Users,
  ArrowRight,
  Star,
  Quote,
  Sparkles,
  Zap,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Award
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="relative overflow-x-hidden">
      {/* Premium Hero Section */}
      <section className="relative pt-20 pb-32 sm:pt-32 sm:pb-48 overflow-hidden">
        {/* Soft Background Gradients */}
        <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-blue-50/40 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[80%] bg-orange-50/30 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2" />
        
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="flex-1 text-center lg:text-left space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white rounded-2xl border border-gray-100 shadow-smooth">
                <div className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-900">Next-Gen Math Learning</span>
              </div>
              
              <div className="space-y-6">
                 <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black text-gray-900 leading-[0.9] tracking-tighter">
                   Master Math <br />
                   <span className="text-[#1E3A8A]">with Purpose.</span>
                 </h1>
                 <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    Join the digital revolution in coaching. Personalized practice engines, 
                    institutional-grade analytics, and expert-led curriculum designed for high performance.
                 </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link href="/login">
                  <Button className="h-20 px-12 rounded-[2rem] text-xl font-black bg-[#F97316] shadow-2xl shadow-orange-600/20 group hover:bg-[#EA6C0A]">
                    Start Learning 
                    <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" size={24} />
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button variant="ghost" className="h-20 px-10 rounded-[2rem] text-xl font-bold border-2 border-transparent hover:border-gray-100 transition-all">
                    Explore Courses
                  </Button>
                </Link>
              </div>

              <div className="pt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-2xl border-4 border-white bg-gray-100 overflow-hidden shadow-smooth">
                       <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200" />
                    </div>
                  ))}
                </div>
                <div className="text-left space-y-1">
                  <div className="flex items-center gap-1">
                     <Star size={14} className="fill-[#FACC15] text-[#FACC15]" />
                     <Star size={14} className="fill-[#FACC15] text-[#FACC15]" />
                     <Star size={14} className="fill-[#FACC15] text-[#FACC15]" />
                     <Star size={14} className="fill-[#FACC15] text-[#FACC15]" />
                     <Star size={14} className="fill-[#FACC15] text-[#FACC15]" />
                  </div>
                  <p className="text-xs font-black text-gray-900 uppercase tracking-widest">Trusted by 5,000+ Students</p>
                </div>
              </div>
            </div>

            <div className="flex-1 relative animate-in fade-in zoom-in duration-1000 delay-200">
               <div className="relative z-10 p-4 bg-white rounded-[3rem] shadow-premium border border-gray-100 rotate-2 hover:rotate-0 transition-transform duration-700">
                  <img
                    src="/images/hero_illustration.png"
                    alt="Education Illustration"
                    className="w-full h-auto rounded-[2.5rem]"
                  />
               </div>
               {/* Decorative elements */}
               <div className="absolute -top-12 -right-12 w-48 h-48 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" />
               <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Modern Features Section */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24 space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-[#F97316] rounded-xl text-[10px] font-black uppercase tracking-widest">
               Platform Excellence
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">The Modern Standard for Math.</h2>
            <p className="text-xl text-gray-500 font-medium">
               Beyond textbooks. A data-driven approach to mastering complex problem-solving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {[
              {
                icon: <Zap size={32} />,
                title: "Smart Practice",
                desc: "Adaptive algorithms that target your weaknesses and reinforce core concepts in real-time.",
                color: "bg-orange-50 text-[#F97316]"
              },
              {
                icon: <TrendingUp size={32} />,
                title: "Deep Analytics",
                desc: "Institutional reports on proficiency, success rate, and time-management at a topic level.",
                color: "bg-blue-50 text-[#1E3A8A]"
              },
              {
                icon: <Award size={32} />,
                title: "Expert Guidance",
                desc: "Curriculum designed by top educators with decades of verified success in competitive exams.",
                color: "bg-yellow-50 text-[#EAB308]"
              }
            ].map((feature, i) => (
              <Card key={i} className="group p-10 border-none shadow-smooth hover:shadow-card hover:-translate-y-2 transition-all duration-500 ease-out rounded-[2.5rem] bg-[#F9FAFB]/50 hover:bg-white overflow-hidden relative">
                <div className={cn("w-16 h-16 rounded-3xl flex items-center justify-center mb-10 transition-transform group-hover:scale-110", feature.color)}>
                  {feature.icon}
                </div>
                <h4 className="text-2xl font-extrabold text-gray-900 mb-4 tracking-tight">{feature.title}</h4>
                <p className="text-gray-500 font-medium leading-relaxed mb-8">
                  {feature.desc}
                </p>
                <div className="flex items-center gap-2 text-[#1E3A8A] font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                   Learn more <ArrowRight size={14} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* High-Impact Stats Section */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A] to-blue-900 -z-10" />
        <div className="absolute top-0 right-0 w-full h-full bg-white/5 mask-image:linear-gradient(to_bottom,transparent,black)" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        
        <div className="container mx-auto px-6 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 sm:gap-16 text-center">
            {[
              { label: "Accuracy Growth", val: "95%" },
              { label: "Smart Questions", val: "20k+" },
              { label: "Certified Tutors", val: "150+" },
              { label: "Successful Rounds", val: "12yr" }
            ].map((s, i) => (
              <div key={i} className="space-y-3 animate-in fade-in zoom-in duration-1000" style={{ animationDelay: `${i * 100}ms` }}>
                <p className="text-5xl md:text-7xl font-black tracking-tighter tabular-nums drop-shadow-2xl">{s.val}</p>
                <p className="text-[10px] md:text-xs font-black text-blue-200 uppercase tracking-[0.3em]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#F9FAFB]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 px-6 space-y-4">
            <h3 className="text-4xl font-black text-gray-900 tracking-tight leading-none">Voices of Success.</h3>
            <p className="text-gray-500 font-medium text-lg">Real results from students who dared to excel.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Arjun S.", role: "JEE aspirant", quote: "The adaptive engine is a game changer. It focuses exactly on my weak spots in Calculus." },
              { name: "Priya R.", role: "Grade 11 Student", quote: "Analytics showed me that I was rushing on Medium problems. My grades jumped by 30% in a month." },
              { name: "Rahul M.", role: "B.Tech Student", quote: "Mathsy is the most professional platform I've used. The interface is clean and distracting-free." }
            ].map((t, i) => (
              <Card key={i} className="p-10 border-none shadow-smooth rounded-[2.5rem] bg-white flex flex-col justify-between hover:shadow-card transition-all group">
                <div className="space-y-8">
                  <div className="flex gap-1 text-[#FACC15]">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} className="fill-current" />)}
                  </div>
                  <p className="text-xl text-gray-700 font-bold leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>
                <div className="mt-12 flex items-center gap-4 border-t border-gray-50 pt-8">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center font-black text-[#1E3A8A]">
                     {t.name.split(' ')[0][0]}
                  </div>
                  <div>
                    <p className="font-extrabold text-gray-900 leading-tight">{t.name}</p>
                    <p className="text-xs text-gray-400 font-black uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-[#F97316] to-[#FACC15] rounded-[3.5rem] p-16 md:p-32 text-center relative overflow-hidden shadow-2xl shadow-orange-600/30">
             {/* Dynamic background patterns */}
             <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
             <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/20 rounded-full blur-[80px]" />
             <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-black/5 rounded-full blur-[80px]" />

            <div className="relative z-10 space-y-12">
               <div className="space-y-6">
                <h2 className="text-5xl md:text-[5rem] font-black text-white leading-[0.9] tracking-tighter drop-shadow-xl">
                  Ready to Master <br />Mathematics?
                </h2>
                <p className="text-[#1E3A8A] font-black text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed opacity-80">
                  Join 5,000+ elite students crushing their academic goals.
                </p>
               </div>
              <Link href="/login" className="inline-block">
                <Button size="lg" className="h-24 px-16 text-2xl font-black bg-[#1E3A8A] text-white hover:bg-blue-900 rounded-[2.5rem] shadow-2xl shadow-blue-900/40 transform hover:scale-105 transition-all">
                  Get Started for Free
                </Button>
              </Link>
              <div className="flex items-center justify-center gap-6 pt-6 font-bold text-[#1E3A8A]/60">
                 <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} />
                    <span className="text-sm">No credit card needed</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <ShieldCheck size={18} />
                    <span className="text-sm">Secure data privacy</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
