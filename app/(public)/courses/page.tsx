import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { BookOpen, GraduationCap, ArrowRight } from "lucide-react";

const courses = [
  {
    title: "Foundation Mathematics",
    level: "Class 8-10",
    description: "Build a strong base with Algebra, Geometry, and Number Theory essentials.",
    topics: 42,
    students: "1,200+",
  },
  {
    title: "Advanced Algebra & Trig",
    level: "Class 11",
    description: "Deep dive into complex functions, trigonometry, and sequences.",
    topics: 58,
    students: "850+",
  },
  {
    title: "Calculus Mastery",
    level: "Class 12",
    description: "Master limits, derivatives, and integration for competitive exams.",
    topics: 75,
    students: "1,500+",
  },
  {
    title: "Competitive Math (JEE)",
    level: "Entrance",
    description: "Intensive training for JEE and other competitive engineering entrance exams.",
    topics: 120,
    students: "600+",
  }
];

export default function CoursesPage() {
  return (
    <div className="pb-24">
      <section className="pt-24 pb-20 bg-[#1E3A8A] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Explore Our Courses</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            From foundation levels to advanced competitive engineering exams, 
            we have a structured curriculum for every aspiration.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {courses.map((course, idx) => (
              <Card key={idx} padding="none" className="overflow-hidden flex flex-col sm:flex-row h-full">
                <div className="w-full sm:w-1/3 bg-gray-50 flex items-center justify-center p-8">
                  <div className="w-20 h-20 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-[#1E3A8A] shadow-soft">
                    {idx % 2 === 0 ? <BookOpen size={40} /> : <GraduationCap size={40} />}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="primary">{course.level}</Badge>
                    <span className="text-xs text-gray-400 font-medium">{course.students} Learners</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{course.title}</h3>
                  <p className="text-gray-500 text-sm mb-6 flex-grow">{course.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-sm font-semibold text-gray-700">{course.topics} Topics</span>
                    <Link href="/login">
                      <Button variant="ghost" size="sm" className="group">
                        Details <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
