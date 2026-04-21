import { Menu, X, ArrowRight, Globe } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./header/Logo";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { to: "/about", label: t('nav.about') || "About" },
    { to: "/services", label: t('nav.services') || "Services" },
    { to: "/portfolio", label: t('nav.portfolio') || "Portfolio" },
    { to: "/blog", label: t('nav.blog') || "Blog" },
    { to: "/contact", label: t('nav.contact') || "Contact" },
  ];

  return (
    <>
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          scrolled 
            ? "bg-primary/80 backdrop-blur-xl border-b border-white/5 py-4" 
            : "bg-transparent py-8"
        }`}
      >
        <div className="container max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex-shrink-0 pointer-events-auto">
            <Logo />
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="group relative w-10 h-10 flex items-center justify-center pointer-events-auto transition-all"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-5 flex flex-col justify-between">
              <motion.span 
                animate={isMenuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: "anticipate" }}
                className="w-full h-0.5 bg-white rounded-full group-hover:bg-accent origin-center"
              />
              <motion.span 
                animate={isMenuOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="w-full h-0.5 bg-white/70 rounded-full group-hover:bg-accent/70"
              />
              <motion.span 
                animate={isMenuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: "anticipate" }}
                className="w-full h-0.5 bg-white rounded-full group-hover:bg-accent origin-center"
              />
            </div>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55] bg-primary flex flex-col items-center justify-center"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px]" />
              <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px]" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            </div>

            <div className="container max-w-6xl mx-auto px-10 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-32">
              <nav className="flex flex-col items-center lg:items-start gap-4 md:gap-6 flex-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex items-baseline gap-4"
                  >
                    <span className="text-accent text-sm md:text-lg font-mono opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-0">
                      0{i + 1}
                    </span>
                    <button
                      onClick={() => {
                        navigate(link.to);
                        setIsMenuOpen(false);
                      }}
                      className="text-4xl sm:text-6xl md:text-8xl font-bold text-white hover:text-white/40 transition-all duration-500 tracking-tighter"
                    >
                      {link.label}
                    </button>
                  </motion.div>
                ))}
              </nav>

              <div className="flex flex-col gap-12 items-center lg:items-start lg:border-l lg:border-white/10 lg:pl-24">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col gap-6 items-center lg:items-start"
                >
                  <span className="text-white/30 text-xs font-black uppercase tracking-[0.3em]">Start a project</span>
                  <Button 
                    size="lg"
                    onClick={() => {
                      navigate("/diagnostic");
                      setIsMenuOpen(false);
                    }}
                    className="bg-white text-primary hover:bg-accent hover:text-white rounded-full px-10 h-20 text-xl font-black group transition-all duration-500 hover:scale-105 active:scale-95"
                  >
                    {t('services.cta.button')}
                    <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </motion.div>

                <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.6 }}
                   className="flex flex-col gap-6 items-center lg:items-start"
                >
                  <span className="text-white/30 text-xs font-black uppercase tracking-[0.3em]">Region</span>
                  <div className="flex items-center gap-3 text-white/60 bg-white/5 px-6 py-3 rounded-full border border-white/10 hover:border-white/20 transition-colors">
                    <Globe className="w-4 h-4 text-accent" />
                    <LanguageSwitcher />
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 left-0 right-0 px-12 hidden md:flex justify-between items-center text-white/20 text-[10px] font-black uppercase tracking-[0.4em]"
            >
              <span>Oppervision Consulting © 2026</span>
              <div className="flex gap-12">
                <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-accent transition-colors">Instagram</a>
                <a href="#" className="hover:text-accent transition-colors">Twitter</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
