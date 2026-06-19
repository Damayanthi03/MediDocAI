import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Target, Lightbulb, Globe, Shield, MessageCircle, Search, FileText, CheckCircle2, Users, Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const values = [
  { icon: Shield, title: "Privacy & Security", desc: "Your health data is encrypted with bank-level security and never sold." },
  { icon: Target, title: "Accuracy First", desc: "Our AI is trained on vetted medical literature and continuously improved." },
  { icon: Lightbulb, title: "Innovation", desc: "We combine cutting-edge AI with real medical expertise." },
  { icon: Globe, title: "Accessibility", desc: "Healthcare guidance for everyone, regardless of location or language." },
];

const howItWorks = [
  { step: "01", icon: MessageCircle, title: "Ask Your Question", desc: "Type any health question in plain language — symptoms, medications, wellness tips, or anything on your mind." },
  { step: "02", icon: Search, title: "AI Analyzes Instantly", desc: "Our GPT-4 powered engine cross-references your query against a vast, up-to-date medical knowledge base." },
  { step: "03", icon: FileText, title: "Get Clear Guidance", desc: "Receive accurate, compassionate answers with actionable next steps — including when to see a professional." },
];

const whyUs = [
  { icon: Star, title: "Evidence-Based", desc: "Every answer is grounded in peer-reviewed medical research, not guesswork." },
  { icon: Users, title: "Built for Everyone", desc: "No medical background required — we explain things in clear, friendly language." },
  { icon: Heart, title: "Empathetic by Design", desc: "We understand health is personal. Our AI responds with warmth and care, not just facts." },
  { icon: CheckCircle2, title: "Always Improving", desc: "Our models are continuously retrained with the latest medical literature and user feedback." },
];

export default function About() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-blue-900 to-teal-700 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-6 bg-white/20 text-white border-white/30">About MediDoc AI</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Democratizing Access to <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-teal-300">Quality Healthcare</span></h1>
            <p className="text-blue-100 text-lg max-w-3xl mx-auto">We believe everyone deserves access to reliable health information. MediDoc AI bridges the gap between patients and healthcare knowledge using the power of artificial intelligence.</p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[["10,000+", "Active Users"], ["99%", "Satisfaction Rate"], ["24/7", "Availability"]].map(([val, label]) => (
              <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <div className="text-4xl font-bold text-blue-600 mb-2">{val}</div>
                <div className="text-slate-600">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">Our Mission</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">What Drives Us</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="h-full border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center mx-auto mb-4">
                      <v.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">{v.title}</h3>
                    <p className="text-sm text-slate-600">{v.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-teal-100 text-teal-700 border-teal-200">How It Works</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Simple as 1-2-3</h2>
            <p className="text-slate-600 max-w-xl mx-auto">Getting health answers has never been easier. Here's how MediDoc AI works.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {howItWorks.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center relative">
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] right-0 h-0.5 bg-gradient-to-r from-blue-200 to-transparent" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10">
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-4xl font-black text-slate-100 -mt-2 mb-2 select-none">{step.step}</div>
                <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">Why MediDoc AI</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Built Different</h2>
            <p className="text-slate-600 max-w-xl mx-auto">We're not just another chatbot. We're a carefully designed health companion.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="h-full border-white bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-sky-500 flex items-center justify-center mx-auto mb-4">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-teal-600 text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience MediDoc AI?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">Start for free — no appointment needed.</p>
          <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-blue-700 hover:bg-blue-50 rounded-full px-8 font-semibold shadow-lg">
            Start Chatting <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
