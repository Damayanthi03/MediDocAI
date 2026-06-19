import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { HeartPulse, MessageCircle, Menu, X, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { logout } from "@/lib/auth";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Features", href: "/features" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar({ transparent = false }: { transparent?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(!transparent);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const { user, isLoggedIn } = useAuth();

  useEffect(() => {
    if (!transparent) { setIsScrolled(true); return; }
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparent]);

  function handleSignOut() {
    logout();
    setLocation("/login");
    setMobileMenuOpen(false);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-teal-400 text-white shadow-lg">
            <HeartPulse className="w-6 h-6" />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
              <MessageCircle className="w-3 h-3" />
            </div>
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? "text-slate-900" : "text-white"}`}>
            MediDoc AI
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-teal-500 ${
                location === link.href
                  ? "text-teal-500 font-semibold"
                  : isScrolled
                  ? "text-slate-600"
                  : "text-white/90"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <div className={`flex items-center gap-2 text-sm font-medium ${isScrolled ? "text-slate-700" : "text-white/90"}`}>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                  {user?.name?.charAt(0).toUpperCase() ?? <User className="w-4 h-4" />}
                </div>
                <span className="hidden lg:block">{user?.name}</span>
              </div>
              <Button
                onClick={() => setLocation("/chat")}
                size="sm"
                className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-full px-5 shadow-md"
              >
                Chat
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className={`flex items-center gap-1.5 font-medium ${isScrolled ? "text-slate-600 hover:text-red-600" : "text-white/80 hover:text-white hover:bg-white/20"}`}
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                onClick={() => setLocation("/login")}
                className={`font-medium ${isScrolled ? "text-slate-700 hover:text-blue-600" : "text-white hover:bg-white/20"}`}
              >
                Log in
              </Button>
              <Button
                onClick={() => setLocation("/register")}
                className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-full px-6 shadow-md"
              >
                Register
              </Button>
            </>
          )}
        </div>

        <button
          className={`md:hidden p-2 rounded-lg ${isScrolled ? "text-slate-700" : "text-white"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block text-sm font-medium py-2 transition-colors hover:text-teal-500 ${
                location === link.href ? "text-teal-500 font-semibold" : "text-slate-700"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-2 py-2 text-sm text-slate-700">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  {user?.name}
                </div>
                <Button onClick={() => { setLocation("/chat"); setMobileMenuOpen(false); }} className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white">
                  Open Chat
                </Button>
                <Button variant="outline" onClick={handleSignOut} className="w-full text-red-600 border-red-200 hover:bg-red-50">
                  <LogOut className="w-4 h-4 mr-2" /> Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => { setLocation("/login"); setMobileMenuOpen(false); }} className="w-full">
                  Log in
                </Button>
                <Button onClick={() => { setLocation("/register"); setMobileMenuOpen(false); }} className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white">
                  Register
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
