import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Globe, ArrowRight, ArrowLeft, Languages, Users, Heart, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const languages = ["English", "Spanish", "French", "German", "Chinese", "Arabic", "Portuguese", "Japanese", "Hindi", "Italian", "Russian", "Korean", "Turkish", "Dutch", "Polish"];
const benefits = [
  { icon: Languages, title: "Natural Conversations", desc: "Chat in your native language for the most accurate and comfortable experience." },
  { icon: Users, title: "Cultural Sensitivity", desc: "Health advice that's aware of cultural context and healthcare practices." },
  { icon: Heart, title: "No Language Barrier", desc: "Access to the same quality health information regardless of your language." },
  { icon: CheckCircle2, title: "Accurate Translations", desc: "Medical terms precisely translated to maintain accuracy and safety." },
];

export default function MultilingualSupport() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-emerald-900 to-emerald-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-emerald-200 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Multilingual Support</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Healthcare in <span className="text-emerald-300">Your Language</span></h1>
            <p className="text-emerald-100 text-lg mb-8">Break the language barrier in healthcare. MediDoc AI supports 15+ languages so everyone can access quality health information in the language they're most comfortable with.</p>
            <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-emerald-700 hover:bg-emerald-50 rounded-full px-8 font-semibold shadow-xl">
              Chat in Your Language <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Supported Languages</h2>
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {languages.map((lang) => (
              <span key={lang} className="px-4 py-2 bg-white border border-emerald-200 text-emerald-700 rounded-full text-sm font-medium shadow-sm">{lang}</span>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-500 flex items-center justify-center flex-shrink-0">
                      <b.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">{b.title}</h3>
                      <p className="text-sm text-slate-600">{b.desc}</p>
                    </div>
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
