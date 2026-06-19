import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Brain, ArrowRight, ArrowLeft, BookOpen, Microscope, Pill, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const categories = [
  { icon: Microscope, title: "Causes & Risk Factors", desc: "Understand what causes diseases and who is most at risk." },
  { icon: BookOpen, title: "Symptoms & Diagnosis", desc: "Learn how conditions are recognized and officially diagnosed." },
  { icon: Pill, title: "Treatment Options", desc: "Explore available treatments, from medications to lifestyle changes." },
  { icon: ShieldCheck, title: "Prevention Strategies", desc: "Evidence-based guidance on preventing or reducing disease risk." },
];

const conditions = ["Diabetes", "Hypertension", "Asthma", "Depression", "Arthritis", "Cancer", "Heart Disease", "Alzheimer's", "COPD", "Kidney Disease", "Obesity", "Stroke"];

export default function DiseaseInfo() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-purple-900 to-purple-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-purple-200 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Disease Information</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Comprehensive <span className="text-purple-300">Disease Database</span></h1>
            <p className="text-purple-100 text-lg mb-8">Access detailed information about hundreds of medical conditions — causes, symptoms, diagnosis, treatments, and prevention — all explained in clear, accessible language.</p>
            <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-purple-700 hover:bg-purple-50 rounded-full px-8 font-semibold shadow-xl">
              Learn About a Condition <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">What We Cover for Each Condition</h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {categories.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <c.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">{c.title}</h3>
                      <p className="text-sm text-slate-600">{c.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <h3 className="text-lg font-semibold text-slate-800 mb-4 text-center">Commonly Searched Conditions</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {conditions.map((c) => (
              <button key={c} onClick={() => setLocation("/chat")} className="px-4 py-2 bg-white border border-purple-200 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-50 hover:border-purple-400 transition-colors shadow-sm">{c}</button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
