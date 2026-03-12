import { Card } from "@/components/ui/Card";
import { CheckCircle2, Target, History, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="pt-24 pb-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Our Mission</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At Mathsy Classes, we believe that every student possesses the potential to excel 
            at mathematics. Our goal is to unlock that potential through technology and guidance.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">The Story of Mathsy</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  Founded in 2014 by a group of passionate mathematics educators, Mathsy Classes 
                  started as a small physical coaching center with a radical idea: 
                  math is about practice, but not all practice is equal.
                </p>
                <p>
                  Over the years, we've developed our proprietary "Smart Engine" that understands 
                  student patterns and predicts exactly which concept they need to work on next.
                </p>
                <p>
                  Today, we support thousands of students across the country, bridging the gap 
                  between traditional coaching and adaptive digital learning.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card className="bg-blue-50/50 border-blue-100">
                <Target className="text-[#1E3A8A] mb-4" size={32} />
                <h3 className="font-bold text-gray-900 mb-2">Excellence</h3>
                <p className="text-sm text-gray-600">Committed to providing the highest quality content.</p>
              </Card>
              <Card className="bg-orange-50/50 border-orange-100">
                <CheckCircle2 className="text-[#F97316] mb-4" size={32} />
                <h3 className="font-bold text-gray-900 mb-2">Integrity</h3>
                <p className="text-sm text-gray-600">Honest reporting on student performance.</p>
              </Card>
              <Card className="bg-yellow-50/50 border-yellow-100">
                <History className="text-yellow-600 mb-4" size={32} />
                <h3 className="font-bold text-gray-900 mb-2">Innovation</h3>
                <p className="text-sm text-gray-600">Constantly improving our adaptive algorithms.</p>
              </Card>
              <Card className="bg-emerald-50/50 border-emerald-100">
                <Users className="text-emerald-600 mb-4" size={32} />
                <h3 className="font-bold text-gray-900 mb-2">Community</h3>
                <p className="text-sm text-gray-600">Fostering a supportive environment for learners.</p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
