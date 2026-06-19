import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Zap, ArrowRight, ArrowLeft, Phone, AlertTriangle, Eye, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const emergencySigns = ["Chest pain or pressure", "Difficulty breathing", "Sudden severe headache", "Signs of stroke (FAST)", "Severe allergic reactions", "Loss of consciousness", "Severe bleeding", "Suspected poisoning"];

const features = [
  { icon: Eye, title: "Real-time Detection", desc: "AI continuously monitors your described symptoms for emergency red flags." },
  { icon: AlertTriangle, title: "Immediate Alerts", desc: "Clear, urgent warnings when symptoms suggest a medical emergency." },
  { icon: Phone, title: "Emergency Guidance", desc: "Step-by-step instructions while waiting for emergency services." },
  { icon: Activity, title: "Vital Sign Awareness", desc: "Recognizes critical combinations of symptoms that require immediate care." },
];

export default function EmergencyDetection() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-red-900 to-red-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-red-200 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Emergency Detection</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4"><span className="text-red-300">Emergency</span> Recognition That Could Save Lives</h1>
            <p className="text-red-100 text-lg mb-6">Our AI is trained to recognize life-threatening symptoms and guide you to seek immediate help. When seconds count, MediDoc AI is your first line of awareness.</p>
            <div className="p-4 bg-white/10 rounded-xl mb-8 border border-white/20">
              <p className="text-white font-semibold text-center">🚨 If you believe you have a medical emergency, call 911 (or your local emergency number) immediately.</p>
            </div>
            <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-red-700 hover:bg-red-50 rounded-full px-8 font-semibold shadow-xl">
              Check Your Symptoms <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Emergency Symptoms We Detect</h2>
              <ul className="space-y-3">
                {emergencySigns.map((sign) => (
                  <li key={sign} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                    <span className="text-slate-700 text-sm">{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              {features.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Card className="border-slate-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-600 to-red-500 flex items-center justify-center flex-shrink-0">
                        <f.icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 text-sm mb-0.5">{f.title}</h3>
                        <p className="text-xs text-slate-600">{f.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
