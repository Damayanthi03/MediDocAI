import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight, HeartPulse, MessageCircle, Shield, Clock, CheckCircle2,
  Brain, Stethoscope, Pill, FileText, Zap, Globe, ChevronRight, Activity, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const features = [
  { icon: Brain, title: "AI-Powered Diagnosis", desc: "Advanced symptom analysis using the latest GPT-4o-mini model." },
  { icon: Shield, title: "Privacy First", desc: "Your health data is encrypted and never shared with third parties." },
  { icon: Clock, title: "24/7 Availability", desc: "Get medical guidance anytime, day or night, from anywhere." },
  { icon: Globe, title: "Multilingual", desc: "Communicate in your native language for better understanding." },
];

const services = [
  { icon: MessageCircle, title: "AI Health Chat", href: "/services/ai-health-chat", color: "from-blue-500 to-blue-600" },
  { icon: Stethoscope, title: "Symptom Checker", href: "/services/symptom-checker", color: "from-teal-500 to-teal-600" },
  { icon: Pill, title: "Medication Info", href: "/services/medication-info", color: "from-sky-500 to-sky-600" },
  { icon: FileText, title: "Report Analyzer", href: "/services/report-analyzer", color: "from-indigo-500 to-indigo-600" },
  { icon: Zap, title: "Emergency Detection", href: "/services/emergency-detection", color: "from-red-500 to-red-600" },
  { icon: Globe, title: "Multilingual Support", href: "/services/multilingual-support", color: "from-emerald-500 to-emerald-600" },
];


export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      <Navbar transparent />

      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0E8DE8 0%, #11A7E8 50%, #13C4D4 100%)" }}
      >
        {/* Animated orbs */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-96 h-96 bg-white/15 rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute -bottom-32 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl pointer-events-none"
        />
        {/* Dot pattern */}
        <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(circle,#fff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-2 text-sm text-white/90 mb-6"
            >
              <Sparkles className="w-4 h-4 text-teal-300" /> AI-Powered Healthcare
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              MediDoc AI:{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-sky-300">
                Your Smart Health Assistant,
              </span>{" "}
              Always by Your Side
            </h1>

            <p className="text-lg text-blue-100 mb-8 leading-relaxed max-w-lg">
              Get instant medical guidance, symptom analysis, and health information powered by advanced AI — available 24/7, right at your fingertips.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button
                size="lg"
                onClick={() => setLocation("/register")}
                className="bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-full px-8 h-13 shadow-xl transition-all duration-200 hover:scale-105 hover:shadow-2xl"
              >
                <HeartPulse className="mr-2 w-5 h-5" /> Get Started Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setLocation("/about")}
                className="border-white/30 text-white bg-white/10 hover:bg-white/20 rounded-full px-8 backdrop-blur-sm"
              >
                See How It Works <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-8">
              {[["10K+", "Users"], ["99%", "Accuracy"], ["24/7", "Support"], ["15+", "Languages"]].map(([val, label]) => (
                <div key={label} className="text-center">
                  <div className="text-2xl font-bold text-teal-300">{val}</div>
                  <div className="text-xs text-blue-200 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — image + 3 floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden md:flex items-center justify-center min-h-[520px]"
          >
            {/* Glow behind image */}
            <div className="absolute inset-0 bg-white/10 rounded-3xl blur-3xl" />

            <img
              src="/images/doctor.png"
              alt="MediDoc AI Health Assistant"
              className="relative z-10 w-full max-w-sm object-contain drop-shadow-2xl"
            />

            {/* Card 1 — Personalized Care (bottom-left) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-8 -left-8 z-20 bg-white rounded-2xl p-4 shadow-2xl w-[220px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center flex-shrink-0">
                  <HeartPulse className="w-4 h-4 text-white" />
                </div>
                <p className="text-sm font-bold text-slate-800">Personalized Care</p>
              </div>
              <p className="text-xs text-slate-500 leading-snug">Health suggestions tailored for you</p>
            </motion.div>

            {/* Card 2 — AI Health Chat (moved left) */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-10 right-4 z-20 bg-white rounded-2xl p-4 shadow-2xl w-[220px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <p className="text-sm font-bold text-slate-800">AI Health Chat</p>
              </div>
              <p className="text-xs text-slate-500 leading-snug">Ask anything about your health 24/7</p>
              <div className="mt-2 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-xs text-teal-600 font-medium">Online · Always available</span>
              </div>
            </motion.div>

            {/* Card 3 — Accuracy stat (middle-left) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-1/2 -translate-y-1/2 -left-8 z-20 bg-white rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3 w-[200px]"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">99% Accuracy</p>
                <p className="text-xs text-slate-500">AI health guidance</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">Why Choose Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Healthcare Redefined with AI</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Experience the future of personal healthcare with our cutting-edge AI technology.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow border-slate-200">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center mb-4">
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

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-teal-100 text-teal-700 border-teal-200">Our Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Comprehensive Health Services</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">From symptom checking to medication information — we've got your health covered.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setLocation(s.href)}
                className="cursor-pointer group"
              >
                <Card className="h-full hover:shadow-lg transition-all border-slate-200 hover:border-blue-200">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <s.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{s.title}</h3>
                      <p className="text-xs text-slate-500 mt-1">Learn more →</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button onClick={() => setLocation("/services")} variant="outline" className="rounded-full px-8 border-blue-200 text-blue-600 hover:bg-blue-50">
              View All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-teal-600">
        <div className="container mx-auto px-4 md:px-6 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Take Control of Your Health?</h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">Join thousands of users who trust MediDoc AI for their health questions. Get started for free today.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-blue-700 hover:bg-blue-50 rounded-full px-8 font-semibold shadow-lg">
                Start Chatting Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => setLocation("/register")} className="border-white/30 text-white bg-white/10 hover:bg-white/20 rounded-full px-8">
                Create Account
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
                  <HeartPulse className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-bold">MediDoc AI</span>
              </div>
              <p className="text-sm">Your trusted AI health companion, available 24/7.</p>
            </div>
            {[
              { heading: "Services", links: ["AI Health Chat", "Symptom Checker", "Medication Info", "Report Analyzer"] },
              { heading: "Company", links: ["About Us", "Features", "Contact", "Privacy Policy"] },
              { heading: "Support", links: ["Help Center", "Community", "Terms of Service", "Accessibility"] },
            ].map((col) => (
              <div key={col.heading}>
                <h4 className="text-white font-semibold mb-4">{col.heading}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}><a href="#" className="text-sm hover:text-teal-400 transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">© 2024 MediDoc AI. All rights reserved.</p>
            <div className="flex items-center gap-1 text-xs">
              <CheckCircle2 className="w-3 h-3 text-teal-400" />
              <span className="text-slate-500">Medical information only — not a substitute for professional advice</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
