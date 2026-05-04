import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Server, FileCode, Network, Briefcase, BarChart, CheckCircle2, ArrowRight, Sparkles, Zap, Shield, Rocket, Database, Cloud, Cpu, Globe } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TargetAudiences from "../components/TargetAudiences";
import TechnologyShowcase from "../components/TechnologyShowcase";
import ClientTestimonials from "../components/portfolio/ClientTestimonials";
import FAQ from "../components/FAQ";
import SEO from "../components/SEO";
import LandingPortfolio from "../components/LandingPortfolio";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const FloatingIcon = ({ Icon, delay, x, y, size }: { Icon: any, delay: number, x: string, y: string, size: number }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ 
      opacity: [0, 0.2, 0],
      y: [0, -20, 0],
      x: [0, 10, 0],
      rotate: [0, 10, 0]
    }}
    transition={{ 
      duration: 5, 
      repeat: Infinity, 
      delay,
      ease: "easeInOut" 
    }}
    style={{ left: x, top: y, position: 'absolute' }}
    className="text-white/20"
  >
    <Icon size={size} />
  </motion.div>
);

const Index = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const handleLinkedInMessage = () => {
    window.open('https://www.linkedin.com/messaging/compose/?recipient=oppervision-consulting-50748b337', '_blank');
  };

  const diagnosticBenefits = [
    t('home.diagnostic.benefit1'),
    t('home.diagnostic.benefit2'),
    t('home.diagnostic.benefit3'),
    t('home.diagnostic.benefit4'),
  ];

  return (
    <div className="min-h-screen bg-primary selection:bg-accent/30 selection:text-accent overflow-x-hidden">
      <SEO />
      <Header />
      
      {/* Dynamic Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden flex items-center justify-center min-h-screen">
        {/* Spotlight Effect */}
        <motion.div 
          className="pointer-events-none absolute inset-0 z-0 opacity-30"
          style={{
            background: `radial-gradient(600px circle at ${springX}px ${springY}px, rgba(79, 70, 229, 0.15), transparent 80%)`,
          }}
        />

        {/* Animated Background Elements */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px] animate-blob"></div>
          <div className="absolute top-[20%] right-[-10%] w-[30%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-20%] left-[20%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] animate-blob animation-delay-4000"></div>
          
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        </div>

        {/* Floating Tech Icons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <FloatingIcon Icon={Cloud} delay={0} x="15%" y="25%" size={32} />
          <FloatingIcon Icon={Database} delay={2} x="85%" y="30%" size={28} />
          <FloatingIcon Icon={Cpu} delay={1} x="20%" y="70%" size={36} />
          <FloatingIcon Icon={Globe} delay={3} x="80%" y="75%" size={30} />
          <FloatingIcon Icon={Server} delay={1.5} x="50%" y="15%" size={24} />
        </div>
        
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-5xl mx-auto text-center"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium mb-8 backdrop-blur-md shadow-2xl"
            >
              <Sparkles className="w-4 h-4 text-accent animate-pulse" />
              <span>Next-Gen IT Infrastructure & Automation</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60 tracking-tight leading-[1.1]"
            >
              {t('home.hero.title')}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-2xl mb-12 text-white/60 max-w-3xl mx-auto leading-relaxed font-light"
            >
              {t('home.hero.subtitle')}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button 
                size="lg"
                onClick={() => navigate("/diagnostic")}
                className="bg-accent hover:bg-accent/90 text-white px-8 h-14 text-lg font-semibold group rounded-full w-full sm:w-auto shadow-[0_0_40px_8px_rgba(79,70,229,0.3)] transition-all hover:shadow-[0_0_60px_12px_rgba(79,70,229,0.4)] hover:scale-105 active:scale-95"
              >
                {t('services.cta.button')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleLinkedInMessage} 
                className="bg-white/5 hover:bg-white/10 text-white border-white/10 px-8 h-14 text-lg rounded-full w-full sm:w-auto backdrop-blur-sm hover:scale-105 active:scale-95 transition-all"
              >
                {t('home.cta.linkedin')}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <LandingPortfolio />

      {/* Seções de 3 a 9 ocultadas conforme solicitado */}
      {false && (
        <>
          {/* Services Section - Bento Grid */}
          <section id="services" className="py-24 bg-secondary">
            <div className="container max-w-7xl mx-auto">
              <div className="text-center mb-20">
                <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Capabilities</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-primary tracking-tight">{t('services.title')}</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                {/* Main Feature - Spans 2 columns */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="md:col-span-2 row-span-1 bg-white rounded-3xl p-8 border border-black/5 shadow-xl hover:shadow-2xl transition-all duration-500 group relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors"></div>
                  <div>
                    <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center mb-6">
                      <Server className="w-6 h-6" />
                    </div>
                    <h4 className="text-2xl font-bold text-primary mb-3">{t('services.monitoring.title')}</h4>
                    <p className="text-muted-foreground leading-relaxed max-w-md">{t('services.monitoring.description')}</p>
                  </div>
                </motion.div>

                {/* Feature 2 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="md:col-span-1 row-span-1 bg-primary text-white rounded-3xl p-8 border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500 group relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-t from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div>
                    <div className="w-12 h-12 bg-white/10 text-white rounded-2xl flex items-center justify-center mb-6">
                      <FileCode className="w-6 h-6" />
                    </div>
                    <h4 className="text-2xl font-bold mb-3">{t('services.automation.title')}</h4>
                    <p className="text-white/60 leading-relaxed">{t('services.automation.description')}</p>
                  </div>
                </motion.div>

                {/* Feature 3 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="md:col-span-1 row-span-1 bg-white rounded-3xl p-8 border border-black/5 shadow-xl hover:shadow-2xl transition-all duration-500 group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Network className="w-6 h-6" />
                    </div>
                    <h4 className="text-2xl font-bold text-primary mb-3">{t('services.infrastructure.title')}</h4>
                    <p className="text-muted-foreground leading-relaxed">{t('services.infrastructure.description')}</p>
                  </div>
                </motion.div>

                {/* Feature 4 - Spans 2 columns */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="md:col-span-2 row-span-1 bg-white rounded-3xl p-8 border border-black/5 shadow-xl hover:shadow-2xl transition-all duration-500 group relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors"></div>
                  <div>
                    <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center mb-6">
                      <BarChart className="w-6 h-6" />
                    </div>
                    <h4 className="text-2xl font-bold text-primary mb-3">{t('services.dashboards.title')}</h4>
                    <p className="text-muted-foreground leading-relaxed max-w-md">{t('services.dashboards.description')}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Target Audiences Section */}
          <div className="bg-secondary pb-10">
            <TargetAudiences />
          </div>

          {/* Technology Showcase */}
          <TechnologyShowcase />

          {/* Testimonials */}
          <ClientTestimonials />

          {/* FAQ Section */}
          <FAQ />

          {/* Modern CTA / Lead Magnet */}
          <section className="py-32 bg-primary relative overflow-hidden">
            {/* Glow Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[120px] pointer-events-none"></div>
            
            <div className="container mx-auto px-4 relative z-10">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden max-w-6xl mx-auto flex flex-col lg:flex-row shadow-2xl">
                <div className="p-10 lg:p-16 lg:w-3/5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-semibold mb-6 uppercase tracking-wider">
                    <Zap className="w-3 h-3 text-accent" />
                    Free Assessment
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
                    {t('services.cta.diagnostic.title')}
                  </h2>
                  <p className="text-lg text-white/60 mb-10 leading-relaxed max-w-lg">
                    {t('services.cta.diagnostic.description')}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mb-10">
                    {diagnosticBenefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="bg-accent/20 p-1.5 rounded-full border border-accent/30">
                          <CheckCircle2 className="w-4 h-4 text-accent" />
                        </div>
                        <span className="text-sm font-medium text-white/80">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    size="lg"
                    onClick={() => navigate("/diagnostic")}
                    className="bg-white text-primary hover:bg-white/90 font-bold px-8 h-14 text-lg w-full sm:w-auto rounded-full transition-transform hover:scale-105"
                  >
                    {t('services.cta.button')}
                  </Button>
                </div>
                
                <div className="lg:w-2/5 relative hidden lg:flex flex-col justify-center items-center p-12 bg-gradient-to-br from-white/5 to-transparent border-l border-white/10">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                  
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="relative z-10 w-48 h-48 bg-gradient-to-br from-accent to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl border border-white/20 rotate-3"
                  >
                    <Shield className="w-20 h-20 text-white" />
                    
                    {/* Floating elements */}
                    <div className="absolute -top-6 -right-6 w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center -rotate-12 shadow-xl">
                      <Rocket className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center rotate-12 shadow-xl">
                      <Server className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      <Footer />
    </div>
  );
};

export default Index;
