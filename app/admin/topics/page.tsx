"use client";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { BookMarked, Plus, Search, FileText, Sparkles, Filter, ChevronRight } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/StatCard";
import { cn } from "@/lib/utils";

const topicPillColors = [
  "bg-blue-50 text-blue-600 border-blue-100",
  "bg-orange-50 text-orange-600 border-orange-100",
  "bg-emerald-50 text-emerald-600 border-emerald-100",
  "bg-violet-50 text-violet-600 border-violet-100",
];

const iconContainers = [
  "bg-blue-100 text-blue-600",
  "bg-orange-100 text-[#F97316]",
  "bg-emerald-100 text-emerald-600",
  "bg-yellow-100 text-[#FACC15]",
];

export default function TopicsPage() {
  const [topics, setTopics] = useState<any[]>([]);
  const [chapters, setChapters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", chapterId: "", order: 0 });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [tRes, cRes] = await Promise.all([
        fetch("/api/admin/topics").then(r => r.json()),
        fetch("/api/admin/chapters").then(r => r.json()),
      ]);
      setTopics(tRes);
      setChapters(cRes);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, order: Number(formData.order) }),
      });
      if (res.ok) {
        setModalOpen(false);
        setFormData({ name: "", chapterId: "", order: 0 });
        fetchData();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#1E3A8A]">
            <Sparkles size={16} className="fill-[#1E3A8A]" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Curriculum</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Topics</h2>
          <p className="text-gray-500 font-medium">Manage specific topics within each chapter</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Button onClick={() => setModalOpen(true)} className="h-12 px-6 rounded-2xl shadow-lg shadow-blue-900/10">
            <Plus size={18} className="mr-2" />
            Create Topic
          </Button>
        </div>
      </div>

      {/* Styled Filter/Search Bar */}
      <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-3xl border border-gray-100 shadow-smooth">
        <div className="relative flex-1 min-w-[280px] group">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#1E3A8A] transition-colors" />
          <input 
            type="text" 
            placeholder="Search topics or chapters..." 
            className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-12 pr-4 text-sm font-medium text-gray-700 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" className="rounded-xl h-11 px-4 text-xs">
             <Filter size={14} className="mr-2" />
             All Chapters
           </Button>
        </div>
      </div>

      {loading ? <LoadingSpinner size="lg" /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic, idx) => (
            <Card key={topic.id} className="group p-5 hover:shadow-card hover:-translate-y-0.5 transition-all duration-300 border-none flex items-center gap-6">
               <div className={cn(
                 "w-16 h-16 rounded-3xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform",
                 iconContainers[idx % iconContainers.length]
               )}>
                 <BookMarked size={28} />
               </div>
               <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{topic.chapter.name}</span>
                    <ChevronRight size={10} className="text-gray-300" />
                  </div>
                  <h3 className="text-lg font-black text-gray-900 truncate leading-tight mb-2">{topic.name}</h3>
                  <div className="flex items-center gap-4">
                     <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                        <FileText size={12} className="text-emerald-500" />
                        <span>{topic._count.questions} Questions</span>
                     </div>
                     <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Order {topic.order}</span>
                  </div>
               </div>
               <button className="p-2 text-gray-300 hover:text-[#1E3A8A] hover:bg-gray-50 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                 <Plus size={18} />
               </button>
            </Card>
          ))}
          {topics.length === 0 && (
            <div className="col-span-full py-24 text-center bg-white border border-dashed border-gray-200 rounded-[2.5rem]">
              <div className="w-20 h-20 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-6">
                <BookMarked size={36} className="text-gray-200" />
              </div>
              <p className="text-gray-400 font-bold text-lg">No curriculum topics found</p>
              <p className="text-gray-300 text-sm mt-1">Get started by creating your first topic!</p>
            </div>
          )}
        </div>
      )}

      {/* Modal Overhaul */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Curriculum Topic" size="md">
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <Input 
            label="Topic Name" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            required 
            placeholder="e.g. Linear Equations"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select 
              label="Select Chapter" 
              value={formData.chapterId} 
              onChange={(e) => setFormData({...formData, chapterId: e.target.value})}
              required
              options={[{value: "", label: "Assign to Chapter"}, ...chapters.map(c => ({value: c.id, label: c.name}))]}
            />
            <Input 
              label="Display Order" 
              type="number" 
              value={formData.order} 
              onChange={(e) => setFormData({...formData, order: Number(e.target.value)})} 
              required 
            />
          </div>
          <div className="flex gap-3 justify-end pt-6 border-t border-gray-50">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)} className="rounded-xl">Cancel</Button>
            <Button type="submit" loading={submitting} className="rounded-xl px-10 shadow-lg shadow-blue-900/10">Build Topic</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
