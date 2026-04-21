import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface NavigationLinkProps {
  to: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const NavigationLink = ({ to, children, onClick }: NavigationLinkProps) => (
  <Link 
    to={to} 
    className="relative group px-5 py-2.5 rounded-full text-white/70 hover:text-white font-medium transition-all duration-300"
    onClick={onClick}
  >
    {/* Animated hover background */}
    <motion.span 
      initial={false}
      whileHover={{ scale: 1.05, opacity: 1 }}
      className="absolute inset-0 bg-white/5 opacity-0 rounded-full -z-10"
    />
    
    {/* Animated dot underneath */}
    <motion.span 
      initial={{ scale: 0, opacity: 0 }}
      whileHover={{ scale: 1, opacity: 1 }}
      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_10px_rgba(79,70,229,0.8)]"
    />
    
    {children}
  </Link>
);

export default NavigationLink;