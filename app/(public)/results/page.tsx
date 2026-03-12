import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Trophy, Star, TrendingUp } from "lucide-react";

export default function ResultsPage() {
  return (
    <div className="pb-24">
      <section className="pt-24 pb-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Our Success Stories</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The achievements of our students are the true measure of our success. 
            We take pride in their hard work and dedication.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
            {[
              { name: "Rahul Deshmukh", result: "JEE Advanced AIR 42", year: "2025" },
              { name: "Sneha Kapur", result: "99.8% in CBSE 12th Math", year: "2025" },
              { name: "Amit Verma", result: "JEE Main 100 Percentile", year: "2024" },
            ].map((res, i) => (
              <Card key={i} className="text-center relative pt-12 overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#FACC15]"></div>
                <div className="w-20 h-20 rounded-full bg-blue-50 border-4 border-white shadow-soft flex items-center justify-center mx-auto absolute -top-10 left-1/2 -ml-10 text-[#1E3A8A] group-hover:scale-110 transition-all">
                  <Trophy size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mt-4">{res.name}</h3>
                <p className="text-[#F97316] font-bold mt-2">{res.result}</p>
                <p className="text-gray-400 text-sm mt-1">Batch of {res.year}</p>
                <div className="mt-6 flex justify-center gap-1">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-[#FACC15] text-[#FACC15]" />)}
                </div>
              </Card>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-xl p-10 md:p-16">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Platform Performance</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Students using our smart practice engine consistently outperform 
                  their peers by an average of 35% in final school and competitive exams.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 font-medium text-gray-800">
                    <TrendingUp className="text-green-500" size={20} />
                    42% Higher retention rate
                  </li>
                  <li className="flex items-center gap-3 font-medium text-gray-800">
                    <TrendingUp className="text-green-500" size={20} />
                    2.5x Faster problem-solving speed
                  </li>
                  <li className="flex items-center gap-3 font-medium text-gray-800">
                    <TrendingUp className="text-green-500" size={20} />
                    92% Confidence score improvement
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-1/3 bg-blue-50/50 rounded-2xl p-8 text-center">
                <p className="text-6xl font-black text-[#1E3A8A] mb-2">350+</p>
                <p className="text-gray-500 font-bold uppercase tracking-wider text-sm">Top JEE Ranks</p>
                <div className="h-px bg-blue-100 my-6"></div>
                <p className="text-4xl font-black text-[#F97316] mb-2">98%</p>
                <p className="text-gray-500 font-bold uppercase tracking-wider text-sm">Pass Percentage</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
