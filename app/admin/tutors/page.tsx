"use client";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { UserCheck, Plus, Search, Mail, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { LoadingSpinner } from "@/components/ui/StatCard";

export default function TutorsPage() {
  const [tutors, setTutors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    bio: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTutors();
  }, []);

  async function fetchTutors() {
    try {
      const res = await fetch("/api/admin/tutors");
      const data = await res.json();
      setTutors(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/admin/tutors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Failed to create tutor");
      }

      setModalOpen(false);
      setFormData({ name: "", email: "", password: "", bio: "" });
      fetchTutors();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  const filteredTutors = tutors.filter(t => 
    t.user.name.toLowerCase().includes(search.toLowerCase()) || 
    t.user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Tutors</h2>
          <p className="text-gray-500">Manage your institute's teaching staff</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={18} className="mr-2" />
          Add New Tutor
        </Button>
      </div>

      <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-gray-100 shadow-card">
        <Search size={18} className="text-gray-400 ml-2" />
        <input 
          type="text" 
          placeholder="Search tutors by name or email..." 
          className="flex-1 bg-transparent border-none focus:ring-0 text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor) => (
            <Card key={tutor.id} hover className="flex flex-col h-full">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-[#F97316] font-bold text-lg">
                  {tutor.user.name[0]}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{tutor.user.name}</h3>
                  <div className="flex items-center gap-1 text-gray-400 text-xs">
                    <Mail size={12} />
                    <span>{tutor.user.email}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 line-clamp-2 mb-6 flex-grow">
                {tutor.bio || "No bio information provided."}
              </p>
              <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                <Badge variant="secondary">Active Tutor</Badge>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              </div>
            </Card>
          ))}
          {filteredTutors.length === 0 && (
            <div className="col-span-full py-20 text-center bg-white border border-dashed border-gray-200 rounded-3xl">
              <UserCheck size={48} className="mx-auto text-gray-200 mb-4" />
              <p className="text-gray-500">No tutors found.</p>
            </div>
          )}
        </div>
      )}

      {/* Create Modal */}
      <Modal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)}
        title="Create New Tutor"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Full Name" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required 
            placeholder="Dr. Rajesh Kumar"
          />
          <Input 
            label="Email Address" 
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required 
            placeholder="rajesh@mathsy.com"
          />
          <Input 
            label="Initial Password" 
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            placeholder="••••••••"
          />
          <Textarea 
            label="Tutor Bio (Optional)" 
            value={formData.bio}
            onChange={(e) => setFormData({...formData, bio: e.target.value})}
            placeholder="Describe their expertise..."
          />
          
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100">
              {error}
            </div>
          )}

          <div className="flex gap-3 justify-end pt-4">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={submitting}>Create Tutor</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
