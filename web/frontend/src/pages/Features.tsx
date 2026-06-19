import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Shield, Zap, Brain, Globe, Clock, Lock, Star, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const features = [
  { icon: Brain, title: "GPT-4 Powered", desc: "Powered by OpenAI's GPT-4o-mini for medical-grade accuracy and nuanced health understanding.", color: "from-blue-500 to-blue-600" },
  { icon: Shield, title: "HIPAA Compliant", desc: "Enterprise-grade security protecting your most sensitive health data.", color: "from-teal-500 to-teal-600" },
  { icon: Zap, title: "Real-time Streaming", desc: "Get responses instantly with our streaming AI technology — no waiting.", color: "from-sky-500 to-sky-600" },
  { icon: Globe, title: "15+ Languages", desc: "Full support for major world languages so you can communicate naturally.", color: "from-emerald-500 to-emerald-600" },
  { icon: Clock, title: "24/7 Availability", desc: "Always on, never sleeps. Get health guidance at 3am or 3pm.", color: "from-purple-500 to-purple-600" },
  { icon: Lock, title: "End-to-End Encryption", desc: "Your conversations are encrypted from your device to our servers.", color: "from-indigo-500 to-indigo-600" },
  { icon: Star, title: "Personalized Advice", desc: "AI that learns your health context to give more relevant guidance over time.", color: "from-orange-500 to-orange-600" },
  { icon: CheckCircle2, title: "Evidence-Based", desc: "All information is grounded in peer-reviewed medical research.", color: "from-red-500 to-red-600" },
];

const comparison = [
  { feature: "Availability", medidoc: "24/7", traditional: "Business hours" },
  { feature: "Wait time", medidoc: "Instant", traditional: "Days to weeks" },
  { feature: "Cost", medidoc: "Free / Low cost", traditional: "High co-pays" },
  { feature: "Languages", medidoc: "15+", traditional: "1–2 typically" },
  { feature: "Privacy", medidoc: "End-to-end encrypted", traditional: "Varies" },
  { feature: "Information depth", medidoc: "Comprehensive AI", traditional: "Limited visit time" },
];

export default function Features() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-blue-900 to-teal-700 text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Features</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-teal-300">Modern Healthcare</span></h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">Every feature is designed to make health information more accessible, accurate, and actionable.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Card className="h-full border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4`}>
                      <f.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                    <p className="text-sm text-slate-600">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-teal-100 text-teal-700 border-teal-200">Comparison</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">MediDoc AI vs. Traditional Healthcare</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 to-teal-500 text-white">
                    <th className="text-left px-6 py-4 font-semibold">Feature</th>
                    <th className="px-6 py-4 font-semibold text-center">MediDoc AI</th>
                    <th className="px-6 py-4 font-semibold text-center text-blue-200">Traditional</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-slate-700">{row.feature}</td>
                      <td className="px-6 py-4 text-sm text-teal-600 font-semibold text-center">{row.medidoc}</td>
                      <td className="px-6 py-4 text-sm text-slate-400 text-center">{row.traditional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-700 to-teal-600 text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-4">Experience These Features Yourself</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">Try MediDoc AI free — no account required to start chatting.</p>
          <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-blue-700 hover:bg-blue-50 rounded-full px-8 font-semibold shadow-lg">
            Try It Now <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
