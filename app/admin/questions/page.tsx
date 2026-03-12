"use client";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Badge, DifficultyBadge, ImportanceBadge } from "@/components/ui/Badge";
import { FileText, Plus, Search, SlidersHorizontal, Image as ImageIcon, Upload, Sparkles } from "lucide-react";
import { MathRenderer } from "@/components/questions/MathRenderer";
import { LoadingSpinner } from "@/components/ui/StatCard";

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [topics, setTopics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);

  // Filters
  const [topicFilter, setTopicFilter] = useState("");
  const [diffFilter, setDiffFilter] = useState("");

  const [formData, setFormData] = useState({
    topicId: "",
    difficulty: "EASY",
    importance: "THREE_STAR",
    questionText: "",
    questionImage: "",
    solutionText: "",
    solutionImage: "",
    options: ["", "", "", ""],
    correctAnswer: "",
  });
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    try {
      const qUrl = `/api/admin/questions?${new URLSearchParams({
        topicId: topicFilter,
        difficulty: diffFilter,
      })}`;
      const [qRes, tRes] = await Promise.all([
        fetch(qUrl).then(r => {
          if (!r.ok) throw new Error("Unauthorized");
          return r.json();
        }),
        fetch("/api/admin/topics").then(r => {
          if (!r.ok) throw new Error("Unauthorized");
          return r.json();
        }),
      ]);
      setQuestions(qRes);
      setTopics(tRes);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [topicFilter, diffFilter]);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>, field: "questionImage" | "solutionImage") {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      setFormData({ ...formData, [field]: data.url });
    } catch (e) {
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setModalOpen(false);
        setFormData({
          topicId: "", difficulty: "EASY", importance: "THREE_STAR",
          questionText: "", questionImage: "", solutionText: "", solutionImage: "",
          options: ["", "", "", ""], correctAnswer: "",
        });
        fetchData();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  }

  const diffOptions = [
    { value: "", label: "All Difficulties" },
    { value: "EASY", label: "Easy" },
    { value: "MEDIUM", label: "Medium" },
    { value: "HARD", label: "Hard" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#1E3A8A]">
            <Sparkles size={16} className="fill-[#1E3A8A]" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Content</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Question Bank</h2>
          <p className="text-gray-500 font-medium">Manage your collection of mathematics questions</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Button variant="outline" onClick={() => setImportModalOpen(true)} className="h-12 px-6 rounded-2xl">
            <Upload size={18} className="mr-2" />
            Bulk Import
          </Button>
          <Button onClick={() => setModalOpen(true)} className="h-12 px-6 rounded-2xl shadow-lg shadow-blue-900/10">
            <Plus size={18} className="mr-2" />
            Add Question
          </Button>
        </div>
      </div>

      {/* Filter Bar Redesign */}
      <div className="flex flex-wrap items-center gap-3 bg-white p-4 rounded-3xl border border-gray-100 shadow-smooth">
        <div className="flex items-center gap-2 text-gray-400 pr-3 border-r border-gray-100">
          <SlidersHorizontal size={16} />
          <span className="text-xs font-black uppercase tracking-wider">Filters</span>
        </div>
        <div className="flex flex-wrap gap-3 flex-1 px-2">
          <select 
            className="bg-gray-50 border border-transparent rounded-xl text-sm px-4 py-2 font-black text-gray-700 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all outline-none"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
          >
            <option value="">All Topics</option>
            {topics.map(t => <option key={t.id} value={t.id}>{t.chapter.name} — {t.name}</option>)}
          </select>
          <select 
            className="bg-gray-50 border border-transparent rounded-xl text-sm px-4 py-2 font-black text-gray-700 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all outline-none"
            value={diffFilter}
            onChange={(e) => setDiffFilter(e.target.value)}
          >
            {diffOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {(topicFilter || diffFilter) && (
            <button
              onClick={() => { setTopicFilter(""); setDiffFilter(""); }}
              className="text-[10px] font-black text-red-400 hover:text-red-500 uppercase tracking-widest px-3 py-2 rounded-xl hover:bg-red-50 transition-all"
            >
              Clear Filters
            </button>
          )}
        </div>
        <div className="ml-auto flex items-center gap-2 text-gray-400 pr-2">
          <Search size={14} />
          <span className="text-[10px] font-black uppercase tracking-widest">{questions.length} Questions</span>
        </div>
      </div>

      {loading ? <LoadingSpinner size="lg" /> : (
        <div className="grid grid-cols-1 gap-6">
          {questions.map((q) => (
            <Card key={q.id} className="shadow-smooth border-none hover:shadow-card hover:-translate-y-1 transition-all duration-500 ease-out p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 space-y-6">
                  <div className="flex items-center flex-wrap gap-2">
                    <Badge variant="primary" className="bg-blue-50 text-blue-600 border-none px-3 font-bold">{q.topic.chapter.name}</Badge>
                    <Badge variant="accent" className="bg-orange-50 text-[#F97316] border-none px-3 font-bold">{q.topic.name}</Badge>
                    <DifficultyBadge difficulty={q.difficulty} />
                    <ImportanceBadge importance={q.importance} />
                  </div>
                  <div className="text-gray-900 font-bold text-lg leading-relaxed">
                    <MathRenderer content={q.questionText} />
                  </div>
                  <div className="grid grid-cols-2 gap-3 max-w-xl">
                    {q.options.map((opt: string, i: number) => (
                      <div
                        key={i}
                        className={`p-4 rounded-2xl border-2 text-sm font-bold transition-all ${
                          opt === q.correctAnswer
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                            : "bg-gray-50 border-gray-100 text-gray-600"
                        }`}
                      >
                        <span className="opacity-40 mr-2">{String.fromCharCode(65 + i)}.</span>
                        {opt}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="md:w-64 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Solution Hint</h4>
                    <p className="text-xs text-gray-500 line-clamp-4 leading-relaxed font-medium">{q.solutionText}</p>
                  </div>
                  <div className="flex gap-2 mt-8">
                    <Button variant="ghost" size="sm" className="flex-1 rounded-xl h-10 hover:bg-gray-100">Edit</Button>
                    <Button variant="danger" size="sm" className="flex-1 rounded-xl h-10">Delete</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
          {questions.length === 0 && (
            <div className="py-24 text-center bg-white border border-dashed border-gray-200 rounded-[2.5rem]">
              <div className="w-20 h-20 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-6">
                <FileText size={36} className="text-gray-200" />
              </div>
              <p className="text-gray-400 font-bold text-lg">No questions matched your search</p>
              <p className="text-gray-300 text-sm mt-1">Try adjusting your filters or add a new question.</p>
            </div>
          )}
        </div>
      )}

      {/* Modern Modal Overhaul */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create New Question" size="lg">
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select 
              label="Select Topic" 
              value={formData.topicId} 
              onChange={(e) => setFormData({...formData, topicId: e.target.value})}
              required
              options={[{value: "", label: "Choose Topic..."}, ...topics.map(t => ({value: t.id, label: `${t.chapter.name}: ${t.name}`}))]}
            />
            <Select 
              label="Difficulty" 
              value={formData.difficulty} 
              onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
              options={[{value: "EASY", label: "Easy"}, {value: "MEDIUM", label: "Medium"}, {value: "HARD", label: "Hard"}]}
            />
            <Select 
              label="Importance" 
              value={formData.importance} 
              onChange={(e) => setFormData({...formData, importance: e.target.value})}
              options={[{value: "THREE_STAR", label: "3 Star (Common)"}, {value: "FOUR_STAR", label: "4 Star (High)"}, {value: "FIVE_STAR", label: "5 Star (Critical)"}]}
            />
          </div>

          <div className="space-y-2">
            <Textarea 
              label="Question Text"
              value={formData.questionText}
              onChange={(e) => setFormData({...formData, questionText: e.target.value})}
              required
              placeholder="Support for LaTeX like $f(x) = x^2$"
              className="h-32"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formData.options.map((opt, i) => (
              <Input 
                key={i}
                label={`Option ${String.fromCharCode(65 + i)}`}
                value={opt}
                onChange={(e) => {
                  const n = [...formData.options];
                  n[i] = e.target.value;
                  setFormData({...formData, options: n});
                }}
                required
              />
            ))}
          </div>

          <Input 
            label="Correct Answer"
            value={formData.correctAnswer}
            onChange={(e) => setFormData({...formData, correctAnswer: e.target.value})}
            required
            placeholder="Must match the exact text of the correct option"
          />

          <Textarea 
            label="Solution Explanation"
            value={formData.solutionText}
            onChange={(e) => setFormData({...formData, solutionText: e.target.value})}
            placeholder="How to solve this step-by-step?"
            className="h-24"
          />

          <div className="flex gap-3 justify-end pt-6 border-t border-gray-50">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)} className="rounded-xl">Cancel</Button>
            <Button type="submit" loading={submitting || uploading} className="rounded-xl px-12 shadow-lg shadow-blue-900/10">Publish Question</Button>
          </div>
        </form>
      </Modal>

      {/* Bulk Import Modal Overhaul */}
      <Modal open={modalOpen} onClose={() => setImportModalOpen(false)} title="Bulk Import Questions" size="md">
         {/* Simplified import UI */}
         <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-20 h-20 rounded-[2rem] bg-gray-50 flex items-center justify-center text-gray-300">
               <Upload size={32} />
            </div>
            <div>
               <p className="font-black text-xl text-gray-900">Upload your CSV</p>
               <p className="text-gray-400 text-sm max-w-xs mx-auto mt-2">Follow the template structure for topic alignment and difficulty settings.</p>
            </div>
            <Button variant="outline" className="rounded-2xl px-8">Select File</Button>
         </div>
      </Modal>
    </div>
  );
}
