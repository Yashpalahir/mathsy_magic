"use client";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { BookOpen, Plus, Sparkles, FolderOpen, ChevronRight, Hash } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/StatCard";
import { cn } from "@/lib/utils";

const chapterGrads = [
  "from-blue-50 to-indigo-50/30 border-blue-100",
  "from-orange-50 to-rose-50/30 border-orange-100",
  "from-emerald-50 to-teal-50/30 border-emerald-100",
];

const iconColors = [
  "bg-blue-600 text-white",
  "bg-orange-600 text-white",
  "bg-emerald-600 text-white",
];

export default function ChaptersPage() {
  const [chapters, setChapters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", description: "", order: 0 });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const res = await fetch("/api/admin/chapters");
      const data = await res.json();
      setChapters(data);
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
      const res = await fetch("/api/admin/chapters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, order: Number(formData.order) }),
      });
      if (res.ok) {
        setModalOpen(false);
        setFormData({ name: "", description: "", order: 0 });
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
          <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Chapters</h2>
          <p className="text-gray-500 font-medium">Organize your curriculum into high-level chapters</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Button onClick={() => setModalOpen(true)} className="h-12 px-6 rounded-2xl shadow-lg shadow-blue-900/10">
            <Plus size={18} className="mr-2" />
            Create Chapter
          </Button>
        </div>
      </div>

      {loading ? <LoadingSpinner size="lg" /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chapters.map((chapter, idx) => (
            <Card key={chapter.id} className={cn(
              "p-8 border-2 transition-all duration-300 hover:shadow-card hover:-translate-y-1 relative group bg-gradient-to-br",
              chapterGrads[idx % chapterGrads.length]
            )}>
              <div className="flex justify-between items-start mb-6">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform",
                  iconColors[idx % iconColors.length]
                )}>
                  <BookOpen size={24} />
                </div>
                <button className="p-2 text-gray-300 hover:text-gray-600 rounded-xl transition-colors">
                   <ChevronRight size={20} />
                </button>
              </div>
              
              <div className="space-y-2 mb-8">
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">{chapter.name}</h3>
                <p className="text-sm text-gray-500 font-medium line-clamp-2 h-10 leading-relaxed">
                  {chapter.description || "No description provided."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-100/50">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-xl border border-gray-100 shadow-sm">
                   <FolderOpen size={12} className={cn(idx % 3 === 0 ? "text-blue-500" : idx % 3 === 1 ? "text-orange-500" : "text-emerald-500")} />
                   <span className="text-[10px] font-black text-gray-700 uppercase tracking-widest">{chapter._count.topics} Topics</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-black text-gray-300 uppercase tracking-widest">
                   <Hash size={10} />
                   <span>Order {chapter.order}</span>
                </div>
              </div>
            </Card>
          ))}
          {chapters.length === 0 && (
            <div className="col-span-full py-24 text-center bg-white border border-dashed border-gray-200 rounded-[2.5rem]">
               <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-4">
                 <FolderOpen size={28} className="text-gray-200" />
               </div>
               <p className="text-gray-400 font-bold">No chapters created yet</p>
            </div>
          )}
        </div>
      )}

      {/* Modern Modal Overhaul */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="New Curriculum Chapter" size="md">
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <Input 
            label="Chapter Name" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            required 
            placeholder="e.g. Algebra"
          />
          <Textarea 
            label="Description" 
            value={formData.description} 
            onChange={(e) => setFormData({...formData, description: e.target.value})} 
            placeholder="Provide a brief overview of this chapter..."
            className="h-32"
          />
          <Input 
            label="Display Order" 
            type="number" 
            value={formData.order} 
            onChange={(e) => setFormData({...formData, order: Number(e.target.value)})} 
            required 
          />
          <div className="flex gap-3 justify-end pt-6 border-t border-gray-50">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)} className="rounded-xl">Cancel</Button>
            <Button type="submit" loading={submitting} className="rounded-xl px-12 shadow-lg shadow-blue-900/10">Build Chapter</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
