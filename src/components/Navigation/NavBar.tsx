import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Cloud, Sparkles, Brain, Database, RefreshCw, Shield, Server, Wrench, Layers, Bot, Video, Ticket, Activity, FileCode, ChevronDown, Search } from 'lucide-react';
import { Logo } from '@/components/Logo';

// Service menu items with routing paths
const servicesMenu = [
  { title: 'Cloud Practice', path: '/services/cloud-practice', icon: Cloud, description: 'Cloud migration and optimization' },
  { title: 'Digital Engineering', path: '/services/digital-engineering', icon: Layers, description: 'Modern software development' },
  { title: 'Big Data & Analytics', path: '/services/big-data', icon: Database, description: 'Data-driven insights' },
  { title: 'App Modernization', path: '/services/app-modernization', icon: RefreshCw, description: 'Legacy system transformation' },
  { title: 'Security', path: '/services/security', icon: Shield, description: 'Comprehensive security solutions' },
  { title: 'Database Management', path: '/services/database-management', icon: Server, description: 'Database optimization' },
  { title: 'ERP Testing', path: '/services/erp-testing', icon: Wrench, description: 'Enterprise testing services' },
];

// AI menu items
const aiMenu = [
  { title: 'AI Solutions', path: '/ai', icon: Sparkles, description: 'AI-powered transformation' },
  { title: 'BFSI Agents', path: '/ai/bfsi-agents', icon: Brain, description: 'Financial service automation' },
  { title: 'Brand Management', path: '/ai/brand-management', icon: FileCode, description: 'AI-driven brand solutions' },
];

// Products menu items
const productsMenu = [
  { title: 'Agent Studio', path: '/products/agent-studio', icon: Bot, description: 'AI agent development platform' },
  { title: 'Atlas API Manager', path: '/products/atlas-api-manager', icon: Layers, description: 'API management solution' },
  { title: 'Ottohm Video', path: '/products/ottohm-video', icon: Video, description: 'Video platform solution' },
  { title: 'ITSM Ticketing', path: '/products/itsm-ticketing', icon: Ticket, description: 'IT service management' },
  { title: 'AIOps', path: '/products/aiops', icon: Activity, description: 'AI-powered operations' },
  { title: 'Smart Contracts', path: '/products/smart-contracts', icon: FileCode, description: 'Blockchain solutions' },
];

// Company menu items
const companyMenu = [
  { title: 'Case Studies', path: '/company/case-studies', description: 'Our success stories' },
  { title: 'Our Team', path: '/company/our-team', description: 'Meet our experts' },
  { title: 'About Us', path: '/company/about-us', description: 'Our story and mission' },
  { title: 'Partners', path: '/company/partners', description: 'Strategic partnerships' },
  { title: 'Careers', path: '/company/careers', description: 'Join our team' },
  { title: 'News & Updates', path: '/company/news', description: 'Latest announcements' },
];

// Dropdown component that uses Links
interface DropdownProps {
  isOpen: boolean;
  onClose: () => void;
  items: Array<{ title: string; path: string; icon?: React.ComponentType<any>; description: string }>;
  columns?: number;
}

function Dropdown({ isOpen, onClose, items, columns = 4 }: DropdownProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed inset-0 bg-black/40 z-[999] cursor-pointer"
            onClick={onClose}
          />
          
          {/* Dropdown Menu */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-[92px] -translate-x-1/2 z-[1000] w-[95vw] max-w-[1280px]"
          >
            <div className="bg-[#1a1a1a] rounded-[8px] shadow-[0px_20px_60px_0px_rgba(0,0,0,0.8)] border border-white/[0.06] overflow-hidden">
              <div className="px-12 py-10">
                <div className={`grid grid-cols-2 md:grid-cols-${columns} gap-8`}>
                  {items.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ 
                          duration: 0.3,
                          delay: index * 0.05,
                          ease: 'easeOut'
                        }}
                      >
                        <Link
                          to={item.path}
                          className="group block"
                          onClick={onClose}
                        >
                          <div className="relative">
                            {IconComponent && (
                              <div className="mb-3">
                                <IconComponent className="w-5 h-5 text-white/60 group-hover:text-purple-400 transition-colors duration-200" />
                              </div>
                            )}
                            <h3 className="font-['Montserrat:SemiBold',sans-serif] text-white text-[15px] leading-[1.5] mb-1 group-hover:text-white/80 transition-colors duration-200">
                              {item.title}
                            </h3>
                            <p className="font-['Montserrat:Regular',sans-serif] text-white/40 text-[13px] leading-[1.4] group-hover:text-white/50 transition-colors duration-200">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Main NavBar component
export function NavBar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  const closeAll = () => {
    setServicesOpen(false);
    setAiOpen(false);
    setProductsOpen(false);
    setCompanyOpen(false);
  };

  const toggleServices = () => {
    closeAll();
    setServicesOpen(!servicesOpen);
  };

  const toggleAI = () => {
    closeAll();
    setAiOpen(!aiOpen);
  };

  const toggleProducts = () => {
    closeAll();
    setProductsOpen(!productsOpen);
  };

  const toggleCompany = () => {
    closeAll();
    setCompanyOpen(!companyOpen);
  };

  return (
    <>
      <nav className="fixed backdrop-blur-[25px] backdrop-filter bg-[rgba(0,0,0,0.5)] content-stretch flex flex-col h-[92px] items-start justify-center left-0 right-0 overflow-visible px-[80px] py-[12px] shadow-[0px_2px_30px_0px_rgba(0,0,0,0.05),0px_8px_72px_-5px_rgba(0,0,0,0.1)] top-0 z-[998]">
        <div className="flex items-center justify-between w-full">
          {/* Logo */}
          <Link to="/" className="flex items-center" onClick={closeAll}>
            <Logo />
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            {/* Services */}
            <button
              onClick={toggleServices}
              className="flex items-center gap-2 font-['Montserrat',sans-serif] text-white text-[14px] font-medium hover:text-white/80 transition-colors cursor-pointer"
            >
              <span>What We Craft</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* AI */}
            <button
              onClick={toggleAI}
              className="flex items-center gap-2 font-['Montserrat',sans-serif] text-white text-[14px] font-medium hover:text-white/80 transition-colors cursor-pointer"
            >
              <span>AI</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${aiOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Products */}
            <button
              onClick={toggleProducts}
              className="flex items-center gap-2 font-['Montserrat',sans-serif] text-white text-[14px] font-medium hover:text-white/80 transition-colors cursor-pointer"
            >
              <span>What Defines Us</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Company / Who We Are */}
            <button
              onClick={toggleCompany}
              className="flex items-center gap-2 font-['Montserrat',sans-serif] text-white text-[14px] font-medium hover:text-white/80 transition-colors cursor-pointer"
            >
              <span>Who We Are</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${companyOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Careers Link */}
            <Link
              to="/company/careers"
              className="font-['Montserrat',sans-serif] text-white text-[14px] font-medium hover:text-white/80 transition-colors"
              onClick={closeAll}
            >
              Grow With Us
            </Link>

            {/* Get Started Button */}
            <Link
              to="/#get-started"
              className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 rounded-full font-['Montserrat',sans-serif] text-white text-[13px] font-semibold transition-all shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50"
              onClick={closeAll}
            >
              Get Started
            </Link>

            {/* Search Icon */}
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <Search className="w-5 h-5 text-white/70 hover:text-white" />
            </button>
          </div>
        </div>

        {/* Bottom shadow */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0px_2px_20px_2px_rgba(53,53,53,0.05)]" />
      </nav>

      {/* Dropdowns */}
      <Dropdown isOpen={servicesOpen} onClose={() => setServicesOpen(false)} items={servicesMenu} columns={4} />
      <Dropdown isOpen={aiOpen} onClose={() => setAiOpen(false)} items={aiMenu} columns={3} />
      <Dropdown isOpen={productsOpen} onClose={() => setProductsOpen(false)} items={productsMenu} columns={3} />
      <Dropdown 
        isOpen={companyOpen} 
        onClose={() => setCompanyOpen(false)} 
        items={companyMenu}
        columns={3}
      />
    </>
  );
}
