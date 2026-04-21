import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Logo = () => (
  <Link 
    to="/" 
    className="flex items-center gap-3 group"
  >
    <motion.div
      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <div className="absolute inset-0 bg-accent/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      <img 
        src="/lovable-uploads/ae0c9ab8-14e8-47d7-abff-65cdffa50371.png" 
        alt="Oppervision Logo" 
        className="h-12 w-12 object-contain relative z-10"
      />
    </motion.div>
    <span className="text-2xl font-bold text-white tracking-tight group-hover:text-accent transition-colors">
      Oppervision
    </span>
  </Link>
);

export default Logo;