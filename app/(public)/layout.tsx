"use client";
import Link from "next/link";
import { GraduationCap, Menu, X, ArrowRight, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/courses" },
    { name: "Results", href: "/results" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Premium Navbar */}
      <header 
        className={cn(
          "sticky top-0 z-[100] w-full transition-all duration-300 border-b border-transparent",
          scrolled 
            ? "bg-white/80 backdrop-blur-xl border-gray-100 py-3 shadow-smooth" 
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-[1rem] bg-gradient-to-br from-[#1E3A8A] to-blue-900 flex items-center justify-center text-[#FACC15] shadow-lg shadow-blue-900/10 group-hover:scale-110 transition-transform duration-500">
              <GraduationCap size={28} />
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-black text-gray-900 leading-none tracking-tight block">Mathsy</span>
              <span className="text-xs font-black text-[#F97316] uppercase tracking-[0.2em] block mt-1">Classes</span>
            </div>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-sm font-bold text-gray-500 hover:text-[#1E3A8A] transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1E3A8A] transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:block">
              <Button variant="ghost" className="font-bold rounded-2xl px-6">Login</Button>
            </Link>
            <Link href="/login">
              <Button className="font-bold rounded-2xl px-8 h-12 shadow-lg shadow-blue-900/10 bg-[#1E3A8A] group">
                Start Learning
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Button>
            </Link>
            
            {/* Mobile Menu Trigger */}
            <button 
              className="lg:hidden p-2 text-gray-600 focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 p-8 shadow-2xl animate-in slide-in-from-top-1 duration-300">
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-black text-gray-900 hover:text-[#1E3A8A]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-gray-50" />
              <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full h-14 rounded-2xl font-bold">Start Learning</Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* Modern Multi-Column Footer */}
      <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-8">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] flex items-center justify-center text-[#FACC15]">
                  <GraduationCap size={24} />
                </div>
                <span className="text-xl font-black text-gray-900 tracking-tight">Mathsy Classes</span>
              </Link>
              <p className="text-gray-500 font-medium leading-relaxed max-w-xs">
                Empowering the next generation of mathematicians through smart practice and institutional excellence.
              </p>
              <div className="flex gap-4">
                {[Twitter, Instagram, Linkedin, Facebook].map((Icon, i) => (
                  <Link key={i} href="#" className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#1E3A8A] hover:text-white transition-all transform hover:-translate-y-1">
                    <Icon size={18} />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-8">Platform</h4>
              <ul className="space-y-5">
                <li><Link href="/courses" className="text-gray-500 hover:text-[#1E3A8A] font-bold text-sm transition-colors">Course Catalog</Link></li>
                <li><Link href="/results" className="text-gray-500 hover:text-[#1E3A8A] font-bold text-sm transition-colors">Success Stories</Link></li>
                <li><Link href="/login" className="text-gray-500 hover:text-[#1E3A8A] font-bold text-sm transition-colors">Practice Dashboard</Link></li>
                <li><Link href="#" className="text-gray-500 hover:text-[#1E3A8A] font-bold text-sm transition-colors">Study Resources</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-8">Company</h4>
              <ul className="space-y-5">
                <li><Link href="/about" className="text-gray-500 hover:text-[#1E3A8A] font-bold text-sm transition-colors">Our Mission</Link></li>
                <li><Link href="/contact" className="text-gray-500 hover:text-[#1E3A8A] font-bold text-sm transition-colors">Support Center</Link></li>
                <li><Link href="#" className="text-gray-500 hover:text-[#1E3A8A] font-bold text-sm transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-gray-500 hover:text-[#1E3A8A] font-bold text-sm transition-colors">Terms of Use</Link></li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-8">Newsletter</h4>
              <p className="text-gray-500 font-medium text-sm">Get the latest mathematical tips and platform updates.</p>
              <div className="flex flex-col gap-3">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-gray-50 border border-transparent rounded-[1.25rem] px-6 py-4 text-sm w-full focus:outline-none focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all font-bold placeholder:text-gray-400" 
                />
                <Button className="h-14 rounded-[1.25rem] font-black uppercase tracking-widest text-xs shadow-lg shadow-blue-900/10">Subscribe</Button>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
              © {new Date().getFullYear()} Mathsy Classes. Excellence Perpetual.
            </p>
            <div className="flex gap-8">
              <Link href="#" className="text-gray-400 hover:text-[#1E3A8A] text-xs font-black uppercase tracking-widest transition-colors">System Status</Link>
              <Link href="#" className="text-gray-400 hover:text-[#1E3A8A] text-xs font-black uppercase tracking-widest transition-colors">Security</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
