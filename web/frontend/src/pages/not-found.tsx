import { Link } from "wouter";
import { HeartPulse, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 flex items-center justify-center p-4">
      <div className="text-center text-white max-w-md">
        <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
          <HeartPulse className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-8xl font-bold text-white/30 mb-2">404</h1>
        <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
        <p className="text-blue-200 mb-8">The page you're looking for doesn't exist. Let's get you back on track.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="bg-white text-blue-700 hover:bg-blue-50 rounded-full px-6 font-semibold">
            <Link href="/"><Home className="w-4 h-4 mr-2" /> Go Home</Link>
          </Button>
          <Button variant="outline" asChild className="border-white/30 text-white bg-white/10 hover:bg-white/20 rounded-full px-6">
            <Link href="/chat"><ArrowLeft className="w-4 h-4 mr-2" /> Try the Chat</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
