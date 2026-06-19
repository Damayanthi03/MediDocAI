import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, CheckCircle2, ArrowLeft, Zap, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const highlights = [
  { icon: Zap, text: "Real-time streaming responses powered by GPT-4o-mini" },
  { icon: Shield, text: "All conversations are encrypted and private" },
  { icon: Clock, text: "Available 24 hours a day, 7 days a week" },
  { icon: CheckCircle2, text: "Evidence-based medical information" },
];

export default function AiHealthChat() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-blue-200 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">AI Health Chat</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Your Personal <span className="text-sky-300">AI Doctor</span> Is Here</h1>
            <p className="text-blue-100 text-lg mb-8">Chat naturally with our AI medical assistant. Ask about symptoms, medications, conditions, or general wellness — get accurate, compassionate answers instantly.</p>
            <Button size="lg" onClick={() => setLocation("/chat")} className="bg-gradient-to-r from-teal-400 to-sky-400 hover:from-teal-500 hover:to-sky-500 text-white rounded-full px-8 font-semibold shadow-xl">
              Start Chatting Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">What Makes Our Chat Special</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((h, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center flex-shrink-0">
                      <h.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-slate-700 text-sm pt-1">{h.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 p-6 bg-amber-50 border border-amber-200 rounded-2xl">
            <p className="text-amber-800 text-sm text-center"><strong>⚠️ Medical Disclaimer:</strong> MediDoc AI provides general health information only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical decisions.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
