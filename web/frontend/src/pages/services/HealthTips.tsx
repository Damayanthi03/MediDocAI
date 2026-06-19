import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Clock, ArrowRight, ArrowLeft, Apple, Dumbbell, Moon, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const tipCategories = [
  { icon: Apple, title: "Nutrition & Diet", desc: "Personalized dietary advice based on your health goals and conditions.", color: "from-green-600 to-green-500" },
  { icon: Dumbbell, title: "Exercise & Fitness", desc: "Safe, effective workout recommendations tailored to your fitness level.", color: "from-orange-600 to-orange-500" },
  { icon: Moon, title: "Sleep Hygiene", desc: "Improve your sleep quality with evidence-based tips and habits.", color: "from-indigo-600 to-indigo-500" },
  { icon: Brain, title: "Mental Wellness", desc: "Strategies for stress management, mindfulness, and mental health.", color: "from-purple-600 to-purple-500" },
];

const dailyTips = [
  "Drink at least 8 glasses of water daily for optimal hydration",
  "Take a 10-minute walk after meals to aid digestion",
  "Practice 5 minutes of deep breathing to reduce stress",
  "Eat a rainbow of vegetables for diverse nutrients",
  "Maintain a consistent sleep schedule, even on weekends",
  "Limit screen time 1 hour before bed for better sleep",
];

export default function HealthTips() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-orange-800 to-orange-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <button onClick={() => setLocation("/services")} className="flex items-center gap-2 text-orange-200 hover:text-white mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Health Tips & Wellness</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Live <span className="text-orange-300">Healthier</span>, Every Day</h1>
            <p className="text-orange-100 text-lg mb-8">Get personalized, evidence-based health tips and wellness advice to help you build better habits and improve your quality of life — one step at a time.</p>
            <Button size="lg" onClick={() => setLocation("/chat")} className="bg-white text-orange-700 hover:bg-orange-50 rounded-full px-8 font-semibold shadow-xl">
              Get Personalized Tips <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Wellness Categories</h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {tipCategories.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="border-slate-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center flex-shrink-0`}>
                      <c.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">{c.title}</h3>
                      <p className="text-sm text-slate-600">{c.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-4 text-center">Today's Quick Tips</h3>
            <ul className="space-y-3">
              {dailyTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
