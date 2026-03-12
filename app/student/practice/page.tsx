"use client";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, DifficultyBadge, ImportanceBadge } from "@/components/ui/Badge";
import { MathRenderer } from "@/components/questions/MathRenderer";
import { LoadingSpinner } from "@/components/ui/StatCard";
import { 
  Zap, ArrowRight, CheckCircle2, XCircle, 
  HelpCircle, RefreshCw, Trophy, Sparkles, BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function PracticePage() {
  const [question, setQuestion] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    fetchNextQuestion();
  }, []);

  async function fetchNextQuestion() {
    setLoading(true);
    setResult(null);
    setSelected(null);
    try {
      const res = await fetch("/api/student/practice");
      if (!res.ok) throw new Error("No question");
      const data = await res.json();
      setQuestion(data);
    } catch (e) {
      setQuestion(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit() {
    if (!selected || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/student/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: question.id, selectedAnswer: selected }),
      });
      const data = await res.json();
      setResult(data);
      if (data.attempt.isCorrect) setStreak(s => s + 1);
      else setStreak(0);
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-32 space-y-4">
      <LoadingSpinner size="lg" />
      <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest animate-pulse">Loading Next Challenge...</p>
    </div>
  );

  if (!question) {
    return (
      <div className="max-w-xl mx-auto flex flex-col items-center justify-center py-32 text-center space-y-8 animate-in fade-in slide-in-from-bottom-8">
        <div className="w-24 h-24 rounded-[3rem] bg-gray-50 flex items-center justify-center text-gray-200 shadow-inner">
          <HelpCircle size={48} />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Practice Complete!</h2>
          <p className="text-gray-500 font-medium">
            You've tackled all ready questions. Ask your tutor to release new topics or try revisiting past analytics.
          </p>
        </div>
        <div className="flex gap-4">
           <Button variant="outline" className="h-14 px-8 rounded-2xl" onClick={() => fetchNextQuestion()}>
            <RefreshCw size={18} className="mr-2" /> Retry Fetch
          </Button>
          <Link href="/student/analytics">
            <Button className="h-14 px-8 rounded-2xl bg-[#1E3A8A] shadow-lg shadow-blue-900/10">View Analytics</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 px-4">
      {/* Exercise Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
           <div className="flex items-center gap-2 text-[#F97316]">
            <Zap size={16} className="fill-[#F97316]" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1E3A8A]">Active Session</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Smart Practice</h2>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-premium">
              <Trophy size={18} className="text-[#FACC15] drop-shadow-sm" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Current Streak</span>
                <span className="text-sm font-black text-gray-900 leading-none">{streak} Problems</span>
              </div>
           </div>
        </div>
      </div>

      <Card className="overflow-hidden border-none shadow-premium p-0 bg-white">
        {/* Topic Banner */}
        <div className="bg-[#1E3A8A] p-6 sm:p-8 flex flex-wrap items-center gap-4 text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16" />
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
             <BookOpen size={14} />
             <span className="text-xs font-black uppercase tracking-widest">{question.topic.chapter.name}</span>
          </div>
          <ChevronRight size={14} className="text-blue-300/40" />
          <span className="text-sm font-bold text-blue-100">{question.topic.name}</span>
          
          <div className="ml-auto flex gap-2">
            <DifficultyBadge difficulty={question.difficulty} className="border-white/20 bg-black/10" />
            <ImportanceBadge importance={question.importance} className="border-white/20 bg-black/10" />
          </div>
        </div>

        <div className="p-8 sm:p-12 md:p-16 space-y-12">
          {/* Question Text */}
          <div className="space-y-8">
             <div className="text-2xl sm:text-3xl text-gray-900 font-bold leading-relaxed tracking-tight">
               <MathRenderer content={question.questionText} />
             </div>
             
             {question.questionImage && (
               <div className="rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-smooth max-h-[400px] flex justify-center bg-[#F9FAFB] p-8">
                  <img src={question.questionImage} alt="Diagram" className="h-full w-auto object-contain hover:scale-105 transition-transform duration-500" />
               </div>
             )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-4">
            {question.options.map((opt: string, i: number) => {
              const char = String.fromCharCode(65 + i);
              const isSelected = selected === opt;
              const isCorrect = result?.correctAnswer === opt;
              const isWrong = result && isSelected && !isCorrect;

              return (
                <button
                  key={i}
                  disabled={!!result}
                  onClick={() => setSelected(opt)}
                  className={cn(
                    "flex items-center gap-6 p-6 sm:p-7 rounded-[2rem] border-2 transition-all text-left group relative",
                    !result && "hover:border-[#1E3A8A] hover:bg-blue-50/20 active:scale-[0.99] border-gray-100 shadow-smooth",
                    !result && isSelected && "border-[#1E3A8A] bg-blue-50/50 shadow-lg shadow-blue-900/5",
                    result && isCorrect && "bg-emerald-50 border-emerald-400 text-emerald-900 shadow-emerald-900/5 shadow-lg",
                    result && isWrong && "bg-red-50 border-red-400 text-red-900 opacity-80",
                    result && !isCorrect && !isWrong && "opacity-40 border-gray-50 scale-95"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center font-black text-lg shrink-0 transition-transform group-hover:scale-110 shadow-sm",
                    isSelected ? "bg-[#1E3A8A] text-white" : "bg-white border border-gray-100 text-gray-400",
                    result && isCorrect && "bg-emerald-500 text-white",
                    result && isWrong && "bg-red-500 text-white"
                  )}>
                    {char}
                  </div>
                  <span className="text-lg font-bold tracking-tight">
                    <MathRenderer content={opt} />
                  </span>
                  {result && isCorrect && (
                    <div className="ml-auto w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 animate-in zoom-in duration-500">
                      <CheckCircle2 size={24} />
                    </div>
                  )}
                  {result && isWrong && (
                    <div className="ml-auto w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 animate-in zoom-in duration-500">
                      <XCircle size={24} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Area */}
          {!result ? (
            <div className="pt-10 flex justify-center">
              <Button 
                size="lg" 
                className="w-full sm:w-auto h-16 px-16 rounded-3xl text-lg font-black shadow-xl shadow-blue-900/20 active:scale-95 transition-all" 
                onClick={handleSubmit}
                disabled={!selected || submitting}
                loading={submitting}
              >
                Submit Answer
              </Button>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-top-6 duration-700 space-y-10">
              <div className={cn(
                "p-8 sm:p-10 rounded-[3rem] border-2 relative overflow-hidden",
                result.attempt.isCorrect ? "bg-emerald-50/30 border-emerald-100" : "bg-red-50/30 border-red-100"
              )}>
                <div className="absolute top-0 right-0 p-8 opacity-10">
                   {result.attempt.isCorrect ? <Sparkles size={80} /> : <XCircle size={80} />}
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      result.attempt.isCorrect ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
                    )}>
                      {result.attempt.isCorrect ? <Sparkles size={20} /> : <BookOpen size={20} />}
                    </div>
                    <h4 className={cn("font-black text-xl tracking-tight", result.attempt.isCorrect ? "text-emerald-800" : "text-red-800")}>
                      {result.attempt.isCorrect ? "Masterful! Correct." : "Let's review the logic:"}
                    </h4>
                  </div>
                  <div className="text-gray-700 leading-relaxed text-lg font-medium prose max-w-none">
                    <MathRenderer content={result.solutionText} />
                  </div>
                  {result.solutionImage && (
                    <div className="mt-8 max-w-md rounded-3xl overflow-hidden border border-gray-100 shadow-smooth bg-white p-4">
                      <img src={result.solutionImage} alt="Solution diagram" className="w-full h-auto rounded-2xl" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-center">
                <Button size="lg" className="h-16 px-16 rounded-3xl text-lg font-black shadow-xl shadow-blue-900/10 group" onClick={fetchNextQuestion}>
                  Next Challenge <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" size={24} />
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

import Link from "next/link";
import { ChevronRight } from "lucide-react";
