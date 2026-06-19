import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Features from "@/pages/Features";
import Contact from "@/pages/Contact";
import Chat from "@/pages/Chat";
import AiHealthChat from "@/pages/services/AiHealthChat";
import SymptomChecker from "@/pages/services/SymptomChecker";
import MedicationInfo from "@/pages/services/MedicationInfo";
import ReportAnalyzer from "@/pages/services/ReportAnalyzer";
import EmergencyDetection from "@/pages/services/EmergencyDetection";
import MultilingualSupport from "@/pages/services/MultilingualSupport";
import DiseaseInfo from "@/pages/services/DiseaseInfo";
import HealthTips from "@/pages/services/HealthTips";
import AlwaysAvailable from "@/pages/services/AlwaysAvailable";
import SecureChatHistory from "@/pages/services/SecureChatHistory";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/features" component={Features} />
      <Route path="/contact" component={Contact} />
      <Route path="/chat" component={Chat} />
      <Route path="/services/ai-health-chat" component={AiHealthChat} />
      <Route path="/services/symptom-checker" component={SymptomChecker} />
      <Route path="/services/medication-info" component={MedicationInfo} />
      <Route path="/services/report-analyzer" component={ReportAnalyzer} />
      <Route path="/services/emergency-detection" component={EmergencyDetection} />
      <Route path="/services/multilingual-support" component={MultilingualSupport} />
      <Route path="/services/disease-info" component={DiseaseInfo} />
      <Route path="/services/health-tips" component={HealthTips} />
      <Route path="/services/always-available" component={AlwaysAvailable} />
      <Route path="/services/secure-chat-history" component={SecureChatHistory} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
