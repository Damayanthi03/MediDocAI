import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Lock, ArrowRight, ArrowLeft, Shield, Key, Eye, FileArchive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const securityFeatures = [
  { icon: Shield, title: "End-to-End Encryption", desc: "Your messages are encrypted from your device all the way to our servers — no one can intercept them." },
  { icon: Key, title: "Zero-Knowledge Architecture", desc: "We can't read your conversations. Only you have access to your health history." },
  { icon: Eye, title: "No Data Selling", desc: "Your health data is never sold to advertisers, insurance companies, or any third parties." },
  { icon: FileArchive, title: "Full Chat History", desc: "Access all your past conversations anytime to track your health journey over time." },
];

const certifications = ["HIPAA Compliant", "SOC 2 Type II", "ISO 27001", "GDPR Ready"];

export default function SecureChatHistory() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-slate-900 to-slate-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-slate-300 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Secure Chat History</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Your Privacy Is Our <span className="text-teal-300">Top Priority</span></h1>
            <p className="text-slate-300 text-lg mb-8">Your health conversations are deeply personal. We protect them with military-grade encryption and a zero-knowledge architecture that ensures only you have access to your data.</p>
            <div className="flex flex-wrap gap-3 mb-8">
              {certifications.map((c) => (
                <span key={c} className="px-3 py-1.5 bg-white/10 border border-white/20 text-white rounded-full text-sm">{c}</span>
              ))}
            </div>
            <Button size="lg" onClick={() => setLocation("/register")} className="bg-gradient-to-r from-teal-400 to-sky-400 hover:from-teal-500 hover:to-sky-500 text-white rounded-full px-8 font-semibold shadow-xl">
              Create Secure Account <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">How We Protect Your Data</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {securityFeatures.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">{f.title}</h3>
                      <p className="text-sm text-slate-600">{f.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 p-6 bg-teal-50 border border-teal-200 rounded-2xl text-center">
            <Lock className="w-8 h-8 text-teal-600 mx-auto mb-3" />
            <p className="text-teal-800 font-semibold">Your conversations are yours. Always.</p>
            <p className="text-teal-600 text-sm mt-1">We are committed to the highest standards of health data privacy.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
