
import { useLanguage } from "@/contexts/LanguageContext";
import NavigationLink from "./NavigationLink";

const DesktopNavigation = () => {
  const { t } = useLanguage();
  
  return (
    <nav className="hidden lg:flex items-center space-x-2">
      <NavigationLink to="/about">{t('nav.about')}</NavigationLink>
      <NavigationLink to="/services">{t('nav.services')}</NavigationLink>
      <NavigationLink to="/portfolio">{t('nav.portfolio')}</NavigationLink>
      <NavigationLink to="/blog">{t('nav.blog')}</NavigationLink>
      <NavigationLink to="/contact">{t('nav.contact')}</NavigationLink>
    </nav>
  );
};

export default DesktopNavigation;
