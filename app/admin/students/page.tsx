"use client";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { GraduationCap, Plus, Search, Mail, UserCheck, Sparkles, Filter } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { LoadingSpinner } from "@/components/ui/StatCard";

const avatarGradients = [
  "from-blue-500 to-indigo-600",
  "from-orange-400 to-rose-500",
  "from-emerald-400 to-teal-500",
  "from-violet-500 to-purple-600",
  "from-amber-400 to-orange-500",
  "from-pink-400 to-rose-500",
];

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [tutors, setTutors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", tutorId: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [sRes, tRes] = await Promise.all([
        fetch("/api/admin/students").then(r => r.json()),
        fetch("/api/admin/tutors").then(r => r.json()),
      ]);
      setStudents(sRes);
      setTutors(tRes);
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
      const res = await fetch("/api/admin/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setModalOpen(false);
        setFormData({ name: "", email: "", password: "", tutorId: "" });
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
            <span className="text-xs font-black uppercase tracking-[0.2em]">Platform Admin</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Students</h2>
          <p className="text-gray-500 font-medium">Manage student profiles and tutor assignments</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Button onClick={() => setModalOpen(true)} className="h-12 px-6 rounded-2xl shadow-lg shadow-blue-900/10">
            <Plus size={18} className="mr-2" />
            Add New Student
          </Button>
        </div>
      </div>

      {/* Enhanced Filter Bar */}
      <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-3xl border border-gray-100 shadow-smooth">
        <div className="relative flex-1 min-w-[300px] group">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#1E3A8A] transition-colors" />
          <input 
            type="text" 
            placeholder="Search students by name or email..." 
            className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-12 pr-4 text-sm font-medium text-gray-700 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-2 ml-auto">
           <Button variant="outline" className="rounded-xl h-11 px-4 text-xs">
             <Filter size={14} className="mr-2" />
             Filters
           </Button>
        </div>
      </div>

      {loading ? <LoadingSpinner size="lg" /> : (
        <Card className="overflow-hidden border-none shadow-smooth p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#F9FAFB] border-b border-gray-100">
                <tr>
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Student</th>
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Assigned Tutor</th>
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Enrolled On</th>
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">Status</th>
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {students.map((student, idx) => (
                  <tr key={student.id} className="group hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${avatarGradients[idx % avatarGradients.length]} flex items-center justify-center text-white font-black text-lg shadow-sm shrink-0`}>
                          {student.user.name[0]}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-gray-900 group-hover:text-[#1E3A8A] transition-colors truncate">{student.user.name}</p>
                          <div className="flex items-center gap-1.5 text-gray-400 text-xs mt-0.5">
                            <Mail size={12} />
                            <span className="truncate">{student.user.email}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      {student.tutor ? (
                        <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-xl border border-gray-100 shadow-sm w-fit">
                          <div className="w-6 h-6 rounded-lg bg-orange-100 flex items-center justify-center text-[#F97316]">
                            <UserCheck size={14} />
                          </div>
                          <span className="text-xs font-bold text-gray-700">{student.tutor.user.name}</span>
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Unassigned</span>
                      )}
                    </td>
                    <td className="px-8 py-5 text-sm font-medium text-gray-500">
                      {new Date(student.enrolledAt).toLocaleDateString("en-US", { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex justify-center">
                        <Badge variant="primary" className="bg-blue-50 text-blue-600 border-none font-bold text-[10px] px-3">ENROLLED</Badge>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="text-[11px] font-black text-[#1E3A8A] uppercase tracking-widest hover:underline opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
                    </td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-24 text-center text-gray-400">
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center text-gray-200">
                          <GraduationCap size={32} />
                        </div>
                        <p className="font-medium italic">No students found.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Modern Add Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Register New Student" size="md">
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Student Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required placeholder="e.g. John Doe" />
            <Input label="Email Address" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required placeholder="john@example.com" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Password" type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
             <Select 
              label="Assign Tutor" 
              value={formData.tutorId} 
              onChange={(e) => setFormData({...formData, tutorId: e.target.value})}
              options={[{value: "", label: "Select a Tutor"}, ...tutors.map(t => ({value: t.id, label: t.user.name}))]}
            />
          </div>
          <div className="flex gap-3 justify-end pt-6 border-t border-gray-50">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)} className="rounded-xl">Cancel</Button>
            <Button type="submit" loading={submitting} className="rounded-xl px-8 shadow-lg shadow-blue-900/10">Complete Registration</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
