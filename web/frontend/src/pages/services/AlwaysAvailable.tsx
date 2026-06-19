import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Clock, ArrowRight, ArrowLeft, Globe, Smartphone, Wifi, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const features = [
  { icon: Clock, title: "Zero Wait Time", desc: "No appointments, no queues. Get answers the moment you need them." },
  { icon: Globe, title: "Any Time Zone", desc: "Whether you're in New York or Tokyo, help is always available." },
  { icon: Smartphone, title: "Any Device", desc: "Access from your phone, tablet, or computer — wherever you are." },
  { icon: Wifi, title: "Instant Responses", desc: "Real-time streaming responses so you're never left waiting." },
];

const stats = [
  { value: "24/7", label: "Availability" },
  { value: "<1s", label: "Response time" },
  { value: "365", label: "Days a year" },
  { value: "0", label: "Appointments needed" },
];

export default function AlwaysAvailable() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-cyan-900 to-cyan-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-cyan-200 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Always Available</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Health Help at <span className="text-cyan-300">3am or 3pm</span></h1>
            <p className="text-cyan-100 text-lg mb-8">Medical questions don't follow business hours. MediDoc AI is always on — 24 hours a day, 365 days a year — ready to help whenever you need it most.</p>
            <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-cyan-700 hover:bg-cyan-50 rounded-full px-8 font-semibold shadow-xl">
              Chat Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="text-3xl font-bold text-cyan-600 mb-1">{s.value}</div>
                <div className="text-sm text-slate-600">{s.label}</div>
              </motion.div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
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
