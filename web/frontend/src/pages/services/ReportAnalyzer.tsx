import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { FileText, ArrowRight, ArrowLeft, Upload, Search, BookOpen, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const capabilities = [
  { icon: Upload, title: "Lab Results", desc: "Understand blood tests, urinalysis, and other lab reports in plain English." },
  { icon: Search, title: "Imaging Reports", desc: "Get clear explanations of X-ray, MRI, CT scan, and ultrasound reports." },
  { icon: BookOpen, title: "Medical Jargon", desc: "We translate complex medical terminology into simple, understandable language." },
  { icon: TrendingUp, title: "Trend Analysis", desc: "Compare results over time to understand how your health is changing." },
];

export default function ReportAnalyzer() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-indigo-900 to-indigo-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-indigo-200 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Report Analyzer</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Understand Your <span className="text-indigo-300">Medical Reports</span></h1>
            <p className="text-indigo-100 text-lg mb-8">Confused by your lab results or medical reports? Our AI breaks down complex medical language into clear, actionable insights you can actually understand.</p>
            <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-indigo-700 hover:bg-indigo-50 rounded-full px-8 font-semibold shadow-xl">
              Analyze a Report <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Report Types We Analyze</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {capabilities.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-500 flex items-center justify-center flex-shrink-0">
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
          <div className="mt-8 p-4 bg-indigo-50 border border-indigo-200 rounded-xl text-center">
            <p className="text-indigo-700 text-sm">Simply paste or describe your report in the chat, and our AI will explain it in plain language.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
