import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Stethoscope, ArrowRight, ArrowLeft, Search, ClipboardList, UserCheck, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const steps = [
  { icon: Search, title: "Describe Symptoms", desc: "Tell the AI about what you're experiencing in plain language." },
  { icon: ClipboardList, title: "AI Analysis", desc: "Our AI analyzes your symptoms against a vast medical database." },
  { icon: UserCheck, title: "Get Guidance", desc: "Receive possible explanations and recommended next steps." },
  { icon: AlertTriangle, title: "Emergency Alerts", desc: "Critical symptoms are flagged for immediate medical attention." },
];

export default function SymptomChecker() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-teal-900 to-teal-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-teal-200 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Symptom Checker</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Understand Your <span className="text-teal-300">Symptoms</span> Instantly</h1>
            <p className="text-teal-100 text-lg mb-8">Describe how you're feeling and get an intelligent, AI-powered analysis of potential causes with clear guidance on what to do next.</p>
            <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-teal-700 hover:bg-teal-50 rounded-full px-8 font-semibold shadow-xl">
              Check Symptoms Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">How It Works</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {steps.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-teal-500 flex items-center justify-center flex-shrink-0">
                        <s.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">Step {i + 1}</span>
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-1">{s.title}</h3>
                    <p className="text-sm text-slate-600">{s.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
