import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { MessageCircle, Stethoscope, Pill, FileText, Zap, Globe, Brain, Clock, Lock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const services = [
  {
    icon: MessageCircle,
    title: "AI Health Chat",
    desc: "Chat with our AI medical assistant anytime. Get instant, accurate health information and guidance powered by GPT-4.",
    href: "/services/ai-health-chat",
    color: "from-blue-500 to-blue-600",
    badge: "Most Popular",
    tagStyle: "bg-blue-50 border-blue-200 text-blue-700",
    btnStyle: "bg-sky-500 hover:bg-sky-600",
    examples: ["Headache advice", "Cold vs flu", "When to see a doctor", "Stress management"],
  },
  {
    icon: Stethoscope,
    title: "Symptom Checker",
    desc: "Describe your symptoms and get an AI-powered analysis with potential causes and recommended next steps.",
    href: "/services/symptom-checker",
    color: "from-teal-500 to-teal-600",
    badge: null,
    tagStyle: "bg-teal-50 border-teal-200 text-teal-700",
    btnStyle: "bg-sky-500 hover:bg-sky-600",
    examples: ["Chest pain", "Shortness of breath", "Fever", "Fatigue"],
  },
  {
    icon: Pill,
    title: "Medication Information",
    desc: "Get comprehensive details about medications including dosage, side effects, interactions, and alternatives.",
    href: "/services/medication-info",
    color: "from-sky-500 to-sky-600",
    badge: null,
    tagStyle: "bg-sky-50 border-sky-200 text-sky-700",
    btnStyle: "bg-sky-500 hover:bg-sky-600",
    examples: ["Paracetamol dosage", "Drug interactions", "Side effects", "Alternatives"],
  },
  {
    icon: FileText,
    title: "Report Analyzer",
    desc: "Upload and understand your medical reports, lab results, and imaging with plain-language explanations.",
    href: "/services/report-analyzer",
    color: "from-indigo-500 to-indigo-600",
    badge: "New",
    tagStyle: "bg-indigo-50 border-indigo-200 text-indigo-700",
    btnStyle: "bg-sky-500 hover:bg-sky-600",
    examples: ["CBC Report", "Blood Sugar Report", "Thyroid Profile", "Cholesterol Test"],
  },
  {
    icon: Zap,
    title: "Emergency Detection",
    desc: "Our AI identifies potential emergency symptoms and guides you to seek immediate medical attention using AI red-flag triage.",
    href: "/services/emergency-detection",
    color: "from-red-500 to-red-600",
    badge: null,
    tagStyle: "bg-red-50 border-red-200 text-red-700",
    btnStyle: "bg-red-600 hover:bg-red-700",
    examples: ["Chest pain", "Difficulty breathing", "Stroke symptoms", "Severe bleeding"],
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    desc: "Access health guidance in 15+ languages to ensure everyone gets barrier-free healthcare guidance.",
    href: "/services/multilingual-support",
    color: "from-emerald-500 to-emerald-600",
    badge: null,
    tagStyle: "bg-emerald-50 border-emerald-200 text-emerald-700",
    btnStyle: "bg-sky-500 hover:bg-sky-600",
    examples: ["English", "Telugu", "Hindi", "More languages coming soon"],
  },
  {
    icon: Brain,
    title: "Disease Information Center",
    desc: "Learn about diseases in simple language — symptoms, causes, prevention, and treatment overview.",
    href: "/services/disease-info",
    color: "from-purple-500 to-purple-600",
    badge: null,
    tagStyle: "bg-purple-50 border-purple-200 text-purple-700",
    btnStyle: "bg-sky-500 hover:bg-sky-600",
    examples: ["Diabetes", "Asthma", "Hypertension", "COVID-19"],
  },
  {
    icon: Clock,
    title: "Health Tips & Preventive Care",
    desc: "Receive personalized wellness advice and preventive healthcare guidance for a healthier life.",
    href: "/services/health-tips",
    color: "from-orange-500 to-orange-600",
    badge: null,
    tagStyle: "bg-orange-50 border-orange-200 text-orange-700",
    btnStyle: "bg-sky-500 hover:bg-sky-600",
    examples: ["Healthy eating habits", "Exercise recommendations", "Hydration tips", "Sleep hygiene"],
  },
  {
    icon: Clock,
    title: "24/7 Healthcare Assistance",
    desc: "Round-the-clock access to general health information and support — always there when you need it.",
    href: "/services/always-available",
    color: "from-cyan-500 to-cyan-600",
    badge: null,
    tagStyle: "bg-cyan-50 border-cyan-200 text-cyan-700",
    btnStyle: "bg-sky-500 hover:bg-sky-600",
    examples: ["Midnight symptom check", "Weekend health queries", "Holiday medical info", "Anytime guidance"],
  },
  {
    icon: Lock,
    title: "Secure Chat History",
    desc: "Your health conversations are encrypted and stored securely for future reference.",
    href: "/services/secure-chat-history",
    color: "from-slate-500 to-slate-600",
    badge: null,
    tagStyle: "bg-slate-100 border-slate-200 text-slate-600",
    btnStyle: "bg-sky-500 hover:bg-sky-600",
    examples: ["Past consultations", "Health timeline", "Saved reports", "Conversation export"],
  },
];

export default function Services() {
  const [, setLocation] = useLocation();

  function tryService(title: string) {
    setLocation(`/chat?service=${encodeURIComponent(title)}`);
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section
        className="pt-28 pb-16 text-white text-center"
        style={{ background: "linear-gradient(180deg, #0E8DE8 0%, #11A7E8 50%, #13C4D4 100%)" }}
      >
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Our Services</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 to-white">Better Health</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">Comprehensive AI-powered health services, all in one place.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group"
              >
                <Card className="h-full border-slate-200 hover:border-blue-200 hover:shadow-lg transition-all bg-white flex flex-col">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <s.icon className="w-6 h-6 text-white" />
                      </div>
                      {s.badge && <Badge className="text-xs bg-blue-100 text-blue-700 border-blue-200">{s.badge}</Badge>}
                    </div>

                    <h3 className="font-bold text-slate-900 mb-2 text-base group-hover:text-blue-600 transition-colors">{s.title}</h3>
                    <p className="text-sm text-slate-500 mb-5 leading-relaxed flex-1">{s.desc}</p>

                    <div className="mb-5">
                      <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase mb-2">Examples</p>
                      <div className="flex flex-wrap gap-2">
                        {s.examples.map((ex) => (
                          <span
                            key={ex}
                            className={`text-xs px-3 py-1 rounded-full border font-medium ${s.tagStyle}`}
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => tryService(s.title)}
                      className={`w-full text-white rounded-full font-semibold text-sm h-9 shadow-sm transition-all hover:scale-[1.02] ${s.btnStyle}`}
                    >
                      Try it <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                    </Button>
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
