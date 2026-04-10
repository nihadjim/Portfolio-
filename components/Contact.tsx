import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Mail, Instagram, Linkedin, Send, Twitter, Youtube } from 'lucide-react';

import { EMAIL, SOCIAL_LINKS } from '../constants';

interface ContactProps {
  isMenuOpen?: boolean;
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { type: "spring", stiffness: 500, damping: 25 } 
  }
};

const Contact: React.FC<ContactProps> = ({ isMenuOpen = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const { scrollY } = useScroll();

  // Handle scroll behavior: hide when scrolling down, show when scrolling up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 50) {
      setIsScrollingDown(true);
    } else {
      setIsScrollingDown(false);
    }
  });

  // Trigger entrance animation after a delay (simulating cinematic intro)
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasLoaded(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Determine if the element should be hidden (during initial load, scroll down, or when menu is open)
  const isHidden = !hasLoaded || isMenuOpen || (isScrollingDown && !isHovered);

  const socialLinks = [
    { href: `mailto:${EMAIL}`, icon: Mail, label: "EMAIL", hoverColor: "group-hover:text-blue-400" },
    { href: SOCIAL_LINKS.instagram, icon: Instagram, label: "@nihadjim", hoverColor: "group-hover:text-pink-500" },
    { href: SOCIAL_LINKS.twitter, icon: Twitter, label: "@nihadjim", hoverColor: "group-hover:text-sky-400" },
    { href: SOCIAL_LINKS.youtube, icon: Youtube, label: "@nihadjim", hoverColor: "group-hover:text-red-500" },
    { href: SOCIAL_LINKS.linkedin, icon: Linkedin, label: "@nihadjim", hoverColor: "group-hover:text-blue-600" },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full px-4 flex justify-center pointer-events-none">
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="bg-black/80 backdrop-blur-2xl border border-white/15 shadow-2xl overflow-hidden pointer-events-auto rounded-full"
        initial={{ y: 200, opacity: 0 }}
        animate={{ 
          y: isHidden ? 200 : 0,
          opacity: isHidden ? 0 : 1
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        <div className="h-14 flex items-center px-6 relative">
           
           {/* Default State: "Let's Create" - always rendered, fades out on hover */}
           <motion.div 
             className="flex items-center justify-center gap-2 cursor-pointer"
             animate={{ 
               opacity: isHovered ? 0 : 1,
               width: isHovered ? 0 : "auto",
               paddingLeft: isHovered ? 0 : undefined,
               paddingRight: isHovered ? 0 : undefined,
             }}
             transition={{ duration: 0.2, ease: "easeInOut" }}
             style={{ overflow: "hidden", whiteSpace: "nowrap" }}
           >
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
             <span className="font-semibold text-white">Let's Create</span>
           </motion.div>

           {/* Expanded State: Social Links - always rendered, fades in on hover */}
           <motion.div 
             className="flex items-center gap-3"
             animate={{ 
               opacity: isHovered ? 1 : 0,
               width: isHovered ? "auto" : 0,
             }}
             transition={{ duration: 0.2, ease: "easeInOut" }}
             style={{ overflow: "hidden" }}
           >
             {socialLinks.map((link, i) => (
               <motion.a 
                 key={link.label + i}
                 variants={itemVariants}
                 initial="hidden"
                 animate={isHovered ? "visible" : "hidden"}
                 transition={{ delay: isHovered ? i * 0.03 : 0 }}
                 href={link.href} 
                 target={link.href.startsWith("mailto") ? undefined : "_blank"} 
                 rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"} 
                 className="p-2.5 rounded-full hover:bg-white/10 text-white transition-colors group relative flex-shrink-0"
               >
                 <link.icon size={18} className={`${link.hoverColor} group-hover:scale-110 transition-all`} />
                 <span className="absolute -top-9 left-1/2 -translate-x-1/2 bg-white text-black px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                   {link.label}
                 </span>
               </motion.a>
             ))}

             <motion.button 
               variants={itemVariants}
               initial="hidden"
               animate={isHovered ? "visible" : "hidden"}
               transition={{ delay: isHovered ? socialLinks.length * 0.03 : 0 }}
               className="bg-white text-black hover:bg-blue-600 hover:text-white px-6 py-2 rounded-full text-[12px] font-black uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(255,255,255,0.2)] flex items-center gap-2 whitespace-nowrap flex-shrink-0 ml-2"
             >
               Hire Me <Send size={14} />
             </motion.button>
           </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;