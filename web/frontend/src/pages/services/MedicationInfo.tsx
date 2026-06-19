import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Pill, ArrowRight, ArrowLeft, AlertCircle, Info, RefreshCw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const features = [
  { icon: Info, title: "Drug Information", desc: "Comprehensive details on thousands of prescription and OTC medications." },
  { icon: AlertCircle, title: "Side Effects", desc: "Complete list of common and rare side effects clearly explained." },
  { icon: RefreshCw, title: "Drug Interactions", desc: "Check how medications interact with each other or with food." },
  { icon: ShieldCheck, title: "Dosage Guidance", desc: "Safe dosage information for adults, children, and special populations." },
];

export default function MedicationInfo() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-sky-900 to-sky-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-sky-200 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Medication Information</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Know Your <span className="text-sky-300">Medications</span></h1>
            <p className="text-sky-100 text-lg mb-8">Get comprehensive information about any medication — dosage, side effects, interactions, and alternatives. Make informed decisions about your health.</p>
            <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-sky-700 hover:bg-sky-50 rounded-full px-8 font-semibold shadow-xl">
              Ask About a Medication <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">What We Cover</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-600 to-sky-500 flex items-center justify-center flex-shrink-0">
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
        </div>
      </section>
    </div>
  );
}
