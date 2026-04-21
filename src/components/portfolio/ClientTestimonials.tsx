
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const testimonials = [
  {
    quote: "Outstanding work on our infrastructure automation. Reduced deployment time by 99% and saved us thousands in operational costs.",
    author: "Pedro Lima",
    role: "CTO at ScaleUp Technologies",
    rating: 5,
    project: "Infrastructure Automation"
  },
  {
    quote: "The email automation system transformed our operations. 80% reduction in manual work and significant improvement in response times.",
    author: "Maria Silva",
    role: "Operations Manager at TechCorp",
    rating: 5,
    project: "Email Automation"
  },
  {
    quote: "Incredible expertise in Kubernetes monitoring. We now catch issues before they impact users. Zero unplanned downtime in 6 months!",
    author: "Carlos Rodriguez",
    role: "DevOps Lead at CloudFirst",
    rating: 5,
    project: "Kubernetes Monitoring"
  }
];

const ClientTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useLanguage();

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-primary mb-4">{t('testimonials.title')}</h2>
          <p className="text-lg text-muted-foreground">{t('testimonials.subtitle')}</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute -top-4 -left-4 text-accent/10">
            <Quote size={80} fill="currentColor" />
          </div>
          
          <div className="bg-secondary/20 rounded-2xl p-8 md:p-12 relative z-10">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <div className="flex justify-center mb-6">
                {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl text-primary italic mb-8 leading-relaxed font-medium">
                "{currentTestimonial.quote}"
              </blockquote>
              
              <div>
                <div className="font-bold text-primary text-lg">{currentTestimonial.author}</div>
                <div className="text-muted-foreground">{currentTestimonial.role}</div>
                <div className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-semibold mt-4">
                  {currentTestimonial.project}
                </div>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-6 mt-10">
              <Button
                variant="ghost"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full hover:bg-accent hover:text-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? "w-8 bg-accent" : "w-2 bg-accent/20"
                    }`}
                  />
                ))}
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full hover:bg-accent hover:text-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientTestimonials;
