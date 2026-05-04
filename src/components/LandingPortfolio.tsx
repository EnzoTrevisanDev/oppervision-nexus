
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import { 
  Cpu, 
  Database, 
  Code, 
  Cloud, 
  Activity, 
  ClipboardList, 
  Users, 
  Target,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const LandingPortfolio = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const capabilities = [
    {
      title: t('landing.portfolio.legacy.title'),
      description: t('landing.portfolio.legacy.description'),
      icon: Cpu,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      title: t('landing.portfolio.data.title'),
      description: t('landing.portfolio.data.description'),
      icon: Database,
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    },
    {
      title: t('landing.portfolio.products.title'),
      description: t('landing.portfolio.products.description'),
      icon: Code,
      color: "text-green-500",
      bg: "bg-green-500/10"
    },
    {
      title: t('landing.portfolio.cloud.title'),
      description: t('landing.portfolio.cloud.description'),
      icon: Cloud,
      color: "text-cyan-500",
      bg: "bg-cyan-500/10"
    },
    {
      title: t('landing.portfolio.support.title'),
      description: t('landing.portfolio.support.description'),
      icon: Activity,
      color: "text-red-500",
      bg: "bg-red-500/10"
    }
  ];

  const models = [
    {
      title: t('landing.portfolio.project.title'),
      description: t('landing.portfolio.project.description'),
      icon: ClipboardList,
      color: "text-orange-500",
      bg: "bg-orange-500/10"
    },
    {
      title: t('landing.portfolio.bodyshop.title'),
      description: t('landing.portfolio.bodyshop.description'),
      icon: Users,
      color: "text-indigo-500",
      bg: "bg-indigo-500/10"
    },
    {
      title: t('landing.portfolio.squads.title'),
      description: t('landing.portfolio.squads.description'),
      icon: Target,
      color: "text-pink-500",
      bg: "bg-pink-500/10"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-primary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[10%] left-[-5%] w-[30%] h-[30%] rounded-full bg-accent/20 blur-[100px]"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-blue-600/20 blur-[100px]"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-accent tracking-widest uppercase mb-3"
          >
            {t('landing.portfolio.title')}
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4"
          >
            {t('landing.portfolio.subtitle')}
          </motion.h3>
        </div>

        {/* Capabilities Grid */}
        <div className="mb-20">
          <motion.h4 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-white mb-10 flex items-center gap-3"
          >
            <div className="w-8 h-1 bg-accent rounded-full"></div>
            {t('landing.portfolio.capabilities.title')}
          </motion.h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="bg-white/5 border-white/10 h-full backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <CardHeader>
                    <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center mb-4`}>
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <CardTitle className="text-white text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-white/60 text-base">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Models Grid */}
        <div>
          <motion.h4 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-white mb-10 flex items-center gap-3"
          >
            <div className="w-8 h-1 bg-accent rounded-full"></div>
            {t('landing.portfolio.models.title')}
          </motion.h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {models.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="bg-white/5 border-white/10 h-full backdrop-blur-sm hover:bg-white/10 transition-colors border-t-2 border-t-accent/50">
                  <CardHeader>
                    <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center mb-4`}>
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <CardTitle className="text-white text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-white/60 text-base">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Button 
            size="lg"
            onClick={() => navigate("/portfolio")}
            className="bg-accent hover:bg-accent/90 text-white px-8 h-14 text-lg font-semibold group rounded-full shadow-[0_0_40px_8px_rgba(79,70,229,0.3)] transition-all hover:scale-105"
          >
            {t('landing.portfolio.viewFull')}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default LandingPortfolio;
