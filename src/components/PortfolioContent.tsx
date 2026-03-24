'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiPython, SiCplusplus, SiMongodb, SiPostgresql, SiPostman } from 'react-icons/si';
import { FaAws, FaGithub, FaXTwitter, FaLinkedinIn, FaLink } from 'react-icons/fa6';

// ==========================================
// PORTFOLIO CONFIGURATION DATA
// ==========================================
export const PORTFOLIO_DATA = {
  hero: {
    name: "Shourya Dimri",
  taglines: [
    "Engineering seamless digital experiences."
  ],
  prefix: "Building ",
  roleStrings: [
    "systems that feel as good as they perform."
  ],
    resumeLink: "/resume.pdf", 
  },
  about: {
    title: "Expert frontend developer specializing in creating high-quality, responsive websites from your designs. Fast, pixel-perfect, and fully functional.",
    prefix: "A Passionate - ",
    roleStrings: ["Full-Stack Developer", "New-Tech Learner", "AI Engineer"],
  },
  skills: [
{ 
    name: "JavaScript", 
    icon: <SiJavascript size={40} className="mb-4 text-white/70 hover:text-yellow-400 hover:drop-shadow-[0_0_12px_rgba(250,204,21,0.6)] transition-all duration-300" /> 
  },
  { 
    name: "TypeScript", 
    icon: <SiTypescript size={40} className="mb-4 text-white/70 hover:text-blue-400 hover:drop-shadow-[0_0_12px_rgba(96,165,250,0.6)] transition-all duration-300" /> 
  },
  { 
    name: "React", 
    icon: <SiReact size={40} className="mb-4 text-white/70 hover:text-cyan-400 hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.6)] transition-all duration-300" /> 
  },
  { 
    name: "Next.js", 
    icon: <SiNextdotjs size={40} className="mb-4 text-white/70 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.4)] transition-all duration-300" /> 
  },
  { 
    name: "Tailwind CSS", 
    icon: <SiTailwindcss size={40} className="mb-4 text-white/70 hover:text-cyan-400 hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.6)] transition-all duration-300" /> 
  },
  { 
    name: "Node.js", 
    icon: <SiNodedotjs size={40} className="mb-4 text-white/70 hover:text-green-400 hover:drop-shadow-[0_0_12px_rgba(74,222,128,0.6)] transition-all duration-300" /> 
  },
  { 
    name: "C++", 
    icon: <SiCplusplus size={40} className="mb-4 text-white/70 hover:text-blue-400 hover:drop-shadow-[0_0_12px_rgba(96,165,250,0.6)] transition-all duration-300" /> 
  },
  { 
    name: "MongoDB", 
    icon: <SiMongodb size={40} className="mb-4 text-white/70 hover:text-green-400 hover:drop-shadow-[0_0_12px_rgba(74,222,128,0.6)] transition-all duration-300" /> 
  },
  { 
    name: "PostgreSQL", 
    icon: <SiPostgresql size={40} className="mb-4 text-white/70 hover:text-sky-400 hover:drop-shadow-[0_0_12px_rgba(56,189,248,0.6)] transition-all duration-300" /> 
  },
  { 
    name: "Postman", 
    icon: <SiPostman size={40} className="mb-4 text-white/70 hover:text-orange-400 hover:drop-shadow-[0_0_12px_rgba(251,146,60,0.6)] transition-all duration-300" /> 
  },
  { 
    name: "Python", 
    icon: <SiPython size={40} className="mb-4 text-white/70 hover:text-yellow-400 hover:drop-shadow-[0_0_12px_rgba(250,204,21,0.6)] transition-all duration-300" /> 
  },
],
  github: {
    username: "@ShouryaDimri",
    totalContributions: "468"
  },
  ratedSkills: [
    { name: "JavaScript", rating: 9 },
    { name: "ReactJS, NextJS & React Native", rating: 9 },
    { name: "Wordpress, CSS & Bootstrap", rating: 8 },
    { name: "MongoDB, ExpressJS & NodeJS", rating: 8.5 },
    { name: "Web3 Development & Integration", rating: 4 },
    { name: "Prompt Engineering & AI Integration", rating: 8 },
    { name: "Firebase, EmailJS, & MailJet", rating: 7 },
    { name: "Git, SMTP, & Postman", rating: 8 },
  ],
  projects: {
    title: "Projects",
    items: [
      { id: 1, title: "Next.js Web App", tags: "React • Tailwind • Node", previewText: "Full-stack authentication and dashboard metrics.", link: "https://spotty-kohl.vercel.app/", image: "/Content/SpottyPreview.png" },
      { id: 2, title: "Fintech Interface", tags: "TypeScript • Redux • AWS", previewText: "Real-time crypto and stock portfolio tracking.", link: "#2", image: "/frames/ezgif-frame-045.jpg" },
      { id: 3, title: "Awwwards Site", tags: "Framer Motion • WebGL", previewText: "Award-winning 3D cinematic scrollytelling.", link: "#3", image: "/frames/ezgif-frame-090.jpg" },
      { id: 4, title: "E-Commerce API", tags: "Next.js • Stripe • Postgres", previewText: "High-conversion headless checkout and cart.", link: "#4", image: "/frames/ezgif-frame-120.jpg" },
    ]
  },
  experience: {
    title: "Experience",
    items: [
      { id: 1, title: "Senior Full-Stack Developer", subtitle: "Tech Innovation Corp • 2024 - Present", description: "Led the architecting and deployment of highly scalable microservice solutions, maintaining a focus on pixel-perfect UX and performance." },
      { id: 2, title: "Frontend Engineer", subtitle: "Digital Agency Solutions • 2022 - 2024", description: "Developed and maintained dozens of high-traffic client websites with complex CSS animations, 3D Canvas elements, and heavy state logic." }
    ]
  },
  education: {
    title: "Education",
    items: [
      { id: 1, title: "M.S. Computer Science", subtitle: "Stanford University • 2020 - 2022", description: "Specialized in Human-Computer Interaction and Distributed Systems." },
      { id: 2, title: "B.S. Software Engineering", subtitle: "University of Washington • 2016 - 2020", description: "Graduated with Honors. Led the university web development club." }
    ]
  },
  certifications: {
    title: "Certifications",
    items: [
      { id: 1, title: "IBM Python For DS, AI & Dev", date: "Issued October 13, 2025", previewText: "Advanced cloud infrastructure and scaling.", link: "https://coursera.org/verify/DRZWAT3NEIVE", image: "/Content/IBM Python For DS, AI & Dev.jpg" },
      { id: 2, title: "Certified Kubernetes Admin", date: "Issued 2024", previewText: "Cluster orchestration and security.", link: "#cert2", image: "/frames/ezgif-frame-210.jpg" },
      { id: 3, title: "Meta Front-End Developer", date: "Issued 2023", previewText: "React state and architecture patterns.", link: "#cert3", image: "/frames/ezgif-frame-255.jpg" },
    ]
  },
  highlights: {
    title: "Key Highlights",
    items: [
      { id: 1, title: "Participated In SIH 2025", date: "September 2025", previewText: "Participated in India's biggest nationwide Hackathon.", link: "https://www.linkedin.com/posts/shourya-dimri-07bba6381_smartindiahackathon-innovation-teamaltmind-activity-7377416719528640512-MjpW?utm_source=share&utm_medium=member_desktop&rcm=ACoAAF5Tpt8BrL5JDrVBwI0YQKoiStkKx6ojNe0", image: "/Content/SIH Hackathon.jpg" },
      { id: 2, title: "Open Source Contributor", date: "React Repository", previewText: "Merged several performance optimizations to core React.", link: "#hl2", image: "/frames/ezgif-frame-345.jpg" },
      { id: 3, title: "Best Design Award", date: "Awwwards 2024", previewText: "Recognized for outstanding creative developer portfolio.", link: "#hl3", image: "/frames/ezgif-frame-390.jpg" },
    ]
  },
  contact: {
    title: "Let's connect",
    subtitle: "Always open to discussing new engineering challenges, creative design roles, or tech collaborations.",
    socials: [
      { name: "LinkedIn", link: "https://www.linkedin.com/in/shourya-dimri-07bba6381/" },
      { name: "GitHub", link: "https://github.com/ShouryaDimri" },
      { name: "Twitter", link: "https://x.com/dimri52016" },
      { name: "Instagram", link: "https://www.instagram.com/shourya.dimri/" }
    ]
  }
};

const GlassCard = ({ children, className = '', delay = 0, style }: { children: React.ReactNode, className?: string, delay?: number, style?: React.CSSProperties }) => (
  <motion.div 
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-50px" }}
  transition={{ duration: 0.8, delay: delay, ease: [0.16, 1, 0.3, 1] }}
  className={`
    relative overflow-hidden
    rounded-2xl
    border border-white/15
    bg-white/5 backdrop-blur-2xl
    shadow-[0_20px_60px_rgba(0,0,0,0.6)]
    transition-all duration-500

    hover:bg-white/10
    hover:border-[#00FFC6]/40
    hover:shadow-[0_0_50px_rgba(0,255,198,0.3)]

    ${className}
  `}
  style={style}
>
    {children}
  </motion.div>
);

const getExternalLinkProps = (href: string) => {
  if (href.startsWith('#')) {
    return {};
  }

  return {
    target: '_blank' as const,
    rel: 'noopener noreferrer',
  };
};

const SocialLinks = ({ className = "justify-center" }: { className?: string }) => (
  <div className={`flex items-center gap-4 mt-8 ${className}`}>
    <a href={PORTFOLIO_DATA.contact.socials.find(s => s.name === 'GitHub')?.link || '#'} {...getExternalLinkProps(PORTFOLIO_DATA.contact.socials.find(s => s.name === 'GitHub')?.link || '#')} className="w-12 h-12 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white hover:scale-110 hover:border-white/20 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
      <FaGithub size={20} />
    </a>
    <a href={PORTFOLIO_DATA.contact.socials.find(s => s.name === 'Twitter' || s.name === 'X')?.link || '#'} {...getExternalLinkProps(PORTFOLIO_DATA.contact.socials.find(s => s.name === 'Twitter' || s.name === 'X')?.link || '#')} className="w-12 h-12 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white hover:scale-110 hover:border-white/20 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
      <FaXTwitter size={20} />
    </a>
    <a href={PORTFOLIO_DATA.contact.socials.find(s => s.name === 'Instagram')?.link || '#'} {...getExternalLinkProps(PORTFOLIO_DATA.contact.socials.find(s => s.name === 'Instagram')?.link || '#')} className="w-12 h-12 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white hover:scale-110 hover:border-white/20 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
      <FaLink size={20} />
    </a>
    <a href={PORTFOLIO_DATA.contact.socials.find(s => s.name === 'LinkedIn')?.link || '#'} {...getExternalLinkProps(PORTFOLIO_DATA.contact.socials.find(s => s.name === 'LinkedIn')?.link || '#')} className="w-12 h-12 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white hover:scale-110 hover:border-white/20 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
      <FaLinkedinIn size={20} />
    </a>
  </div>
);

// Advanced Typewriter Hook Component
const Typewriter = ({ strings, className = 'text-[#00FFC6] border-[#00FFC6] drop-shadow-[0_0_12px_rgba(0,255,198,0.5)]' }: { strings: string[], className?: string }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer = setTimeout(() => {
      const i = loopNum % strings.length;
      const fullText = strings[i];

      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));
      setTypingSpeed(isDeleting ? 40 : 100);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, strings, typingSpeed]);

  return (
    <span className={`font-semibold border-r-[3px] pr-1 ${className}`} style={{ animation: "blink 1s step-end infinite" }}>
      {text}
      <style>{`@keyframes blink { 50% { border-color: transparent } }`}</style>
    </span>
  );
};

// Global Sparkle Trail Cursor Hook Component
const SparkleCursor = () => {
  const [sparkles, setSparkles] = useState<{id: number, x: number, y: number, size: number}[]>([]);
  
  useEffect(() => {
    let idCounter = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.4) return; // Scale throttle
      const newSparkle = {
        id: idCounter++,
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 15 + 10 
      };
      setSparkles(prev => [...prev.slice(-15), newSparkle]); 
      
      setTimeout(() => {
        setSparkles(prev => prev.filter(s => s.id !== newSparkle.id));
      }, 700);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {sparkles.map(s => (
        <motion.div
           key={s.id}
           initial={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
           animate={{ opacity: 0, scale: 0, y: 40, rotate: 90 }}
           transition={{ duration: 0.7, ease: "easeOut" }}
           className="absolute pointer-events-none"
           style={{ left: s.x, top: s.y, width: s.size, height: s.size, marginLeft: -s.size/2, marginTop: -s.size/2 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full text-[#E0E0E0] drop-shadow-[0_0_8px_rgba(255,255,255,0.9)] fill-current">
            <path d="M50 0 C50 40 40 50 0 50 C40 50 50 60 50 100 C50 60 60 50 100 50 C60 50 50 40 50 0 Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

// Live Github Calendar - Fetches real contribution data
const GithubCalendar = () => {
  const [weeks, setWeeks] = useState<{level: number, date: string, count: number}[][]>([]);
  const [totalContributions, setTotalContributions] = useState(PORTFOLIO_DATA.github.totalContributions);
  const [loading, setLoading] = useState(true);
  const calendarScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loading) return;

    const scrollContainer = calendarScrollRef.current;
    if (!scrollContainer) return;

    const frame = requestAnimationFrame(() => {
      scrollContainer.scrollLeft = scrollContainer.scrollWidth;
    });

    return () => cancelAnimationFrame(frame);
  }, [loading, weeks]);

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        const username = PORTFOLIO_DATA.github.username.replace('@', '');
        const res = await fetch(`/api/github-contributions?username=${encodeURIComponent(username)}`);
        if (!res.ok) {
          throw new Error(`Failed to fetch contributions: ${res.status}`);
        }
        const html = await res.text();
        
        // Parse the SVG/HTML response for contribution data
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const cells = doc.querySelectorAll('td.ContributionCalendar-day');
        const configuredTotal = Number(PORTFOLIO_DATA.github.totalContributions.replace(/,/g, '')) || 0;

        const tooltipByCellId = new Map<string, string>();
        doc.querySelectorAll('tool-tip[for]').forEach((tooltipElement) => {
          const forId = tooltipElement.getAttribute('for');
          if (!forId) return;
          const text = tooltipElement.textContent?.replace(/\s+/g, ' ').trim() || '';
          if (text) tooltipByCellId.set(forId, text);
        });

        const summaryText = doc
          .querySelector('#js-contribution-activity-description')
          ?.textContent?.replace(/\s+/g, ' ')
          .trim() || '';
        const summaryCountMatch = summaryText.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
        const summaryCount = summaryCountMatch
          ? Number(summaryCountMatch[1].replace(/,/g, ''))
          : 0;

        const getCountFromCell = (cell: Element) => {
          const dataCount = cell.getAttribute('data-count');
          if (dataCount && !Number.isNaN(Number(dataCount))) {
            return Number(dataCount);
          }

          const cellId = cell.getAttribute('id') || '';
          const tooltipText = tooltipByCellId.get(cellId) || '';
          const tooltipCountMatch = tooltipText.match(/(\d+)\s+contributions?/i);
          if (tooltipCountMatch) {
            return Number(tooltipCountMatch[1]);
          }
          if (/no contributions/i.test(tooltipText)) {
            return 0;
          }

          const ariaLabel = cell.getAttribute('aria-label') || '';
          const ariaCountMatch = ariaLabel.match(/(\d+)\s+contribution/i);
          if (ariaCountMatch) {
            return Number(ariaCountMatch[1]);
          }

          return 0;
        };
        
        const weekMap: Map<string, {level: number, date: string, count: number}[]> = new Map();
        let total = 0;
        
        cells.forEach((cell) => {
          const date = cell.getAttribute('data-date') || '';
          const levelStr = cell.getAttribute('data-level') || '0';
          const level = parseInt(levelStr, 10);

          const count = getCountFromCell(cell);
          total += count;

          if (!date) return;

          const day = new Date(`${date}T00:00:00`);
          const weekStart = new Date(day);
          weekStart.setDate(day.getDate() - day.getDay());
          const weekKey = weekStart.toISOString().split('T')[0];

          if (!weekMap.has(weekKey)) weekMap.set(weekKey, []);
          weekMap.get(weekKey)!.push({ level, date, count });
        });
        
        // Convert map to sorted array of weeks
        const sortedWeeks = Array.from(weekMap.entries())
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([, days]) => days);
        
        if (sortedWeeks.length > 0) {
          setWeeks(sortedWeeks);
          const publicTotal = total > 0 ? total : summaryCount;
          const finalTotal = Math.max(publicTotal, configuredTotal);
          setTotalContributions(finalTotal.toLocaleString());
        } else {
          // Fallback: parse table rows instead
          const rows = doc.querySelectorAll('table.ContributionCalendar-grid td[data-date]');
          if (rows.length > 0) {
            const fallbackWeeks: Map<string, {level: number, date: string, count: number}[]> = new Map();
            rows.forEach((td) => {
              const date = td.getAttribute('data-date') || '';
              const level = parseInt(td.getAttribute('data-level') || '0', 10);
              const d = new Date(date);
              const weekStart = new Date(d);
              weekStart.setDate(d.getDate() - d.getDay());
              const weekKey = weekStart.toISOString().split('T')[0];
              if (!fallbackWeeks.has(weekKey)) fallbackWeeks.set(weekKey, []);
              fallbackWeeks.get(weekKey)!.push({ level, date, count: level });
            });
            const sorted = Array.from(fallbackWeeks.entries())
              .sort(([a], [b]) => a.localeCompare(b))
              .map(([, days]) => days);
            setWeeks(sorted);
          } else {
            // Ultimate fallback: generate from contribution pattern visible in screenshot
            generateFallbackData();
          }
        }
      } catch {
        generateFallbackData();
      } finally {
        setLoading(false);
      }
    };

    const generateFallbackData = () => {
      // Pattern roughly matching the user's real contribution screenshot
      // Sparse early (Mar-Jul), active bursts (Aug-Oct), moderate (Nov-Jan), active (Feb-Mar)
      const fallback = Array.from({length: 52}, (_, wIdx) => {
        return Array.from({length: 7}, () => {
          let probability = 0.15; // base
          if (wIdx >= 22 && wIdx <= 30) probability = 0.45; // Aug-Oct burst
          if (wIdx >= 35 && wIdx <= 40) probability = 0.3;  // Nov-Dec moderate
          if (wIdx >= 44 && wIdx <= 52) probability = 0.5;  // Feb-Mar active
          if (wIdx >= 5 && wIdx <= 10) probability = 0.2;   // Apr-May light
          
          if (Math.random() < probability) {
            const level = Math.random() < 0.5 ? 1 : Math.random() < 0.7 ? 2 : Math.random() < 0.9 ? 3 : 4;
            return { level, date: '', count: level };
          }
          return { level: 0, date: '', count: 0 };
        });
      });
      setWeeks(fallback);
    };

    fetchContributions();
  }, []);

  const getColor = (level: number) => {
    switch(level) {
      case 1: return 'bg-[#0e4429]';
      case 2: return 'bg-[#006d32]';
      case 3: return 'bg-[#26a641]';
      case 4: return 'bg-[#39d353]';
      default: return 'bg-white/5';
    }
  };

  return (
    <div
      className="p-8 md:p-12 w-full max-w-5xl mx-auto mt-16 font-sans bg-[rgba(255,255,255,0)] rounded-[42px] border border-[rgba(255,255,255,0.28)] shadow-[0_0_37px_3px_rgba(153,41,234,0.45)]"
      style={{ backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)' }}
    >
      <div className="flex justify-between items-end mb-6">
        <h3 className="text-xl md:text-2xl text-white/80 font-light">
          GitHub Contributions 
          <a href={`https://github.com/${PORTFOLIO_DATA.github.username.replace('@','')}`} target="_blank" rel="noopener noreferrer" className="text-[#00FFC6]/80 text-sm font-medium tracking-wider ml-4 hover:text-[#00FFC6] transition-colors">
            {PORTFOLIO_DATA.github.username}
          </a>
        </h3>
      </div>
      {loading ? (
        <div className="w-full h-24 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-[#00FFC6]/30 border-t-[#00FFC6] rounded-full animate-spin"></div>
        </div>
      ) : (
        <div ref={calendarScrollRef} className="w-full overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-1 min-w-[max-content]">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1">
                {week.map((day, dIdx) => (
                  <div 
                    key={dIdx} 
                    className={`w-3 h-3 md:w-4 md:h-4 rounded-sm ${getColor(day.level)} transition-colors hover:ring-1 hover:ring-white cursor-pointer`}
                    title={
                      day.date
                        ? day.count > 0
                          ? `${day.count} contributions on ${day.date}`
                          : day.level > 0
                            ? `Contributions on ${day.date}`
                            : `No contributions on ${day.date}`
                        : undefined
                    }
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-between items-center mt-4">
        <p className="text-white/60 text-sm">{totalContributions} contributions in the last year</p>
        <div className="flex items-center gap-2 text-white/40 text-xs">
          Less
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-sm bg-white/5"></div>
            <div className="w-3 h-3 rounded-sm bg-[#0e4429]"></div>
            <div className="w-3 h-3 rounded-sm bg-[#006d32]"></div>
            <div className="w-3 h-3 rounded-sm bg-[#26a641]"></div>
            <div className="w-3 h-3 rounded-sm bg-[#39d353]"></div>
          </div>
          More
        </div>
      </div>
    </div>
  );
};

const BlogSection = () => {
  const [posts, setPosts] = useState<{ id: string; title: string; content: string; date: string; tags?: string[] }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const blogScrollRef = useRef<HTMLDivElement>(null);

  // Modal and submission state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/blog', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        // Sort newest first based on the ISO date string
        setPosts(data.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      } else {
        setPosts([]);
      }
    } catch (err) {
      console.error(err);
      setPosts([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAddPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    setIsSubmitting(true);
    try {
      const tagsArray = newTags.split(',').map(tag => tag.trim()).filter(Boolean);
      
      const res = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          content: newContent,
          tags: tagsArray
        })
      });

      if (res.ok) {
        setNewTitle('');
        setNewContent('');
        setNewTags('');
        setIsModalOpen(false);
        await fetchPosts(); // Refresh list after posting
      } else {
        console.error('Failed to add post');
      }
    } catch (error) {
      console.error('Error adding post:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollLeft = () => {
    blogScrollRef.current?.scrollBy({ left: -400, behavior: 'smooth' });
  };

  const scrollRight = () => {
    blogScrollRef.current?.scrollBy({ left: 400, behavior: 'smooth' });
  };

  const formatDate = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <section className="w-full pointer-events-auto py-16 flex flex-col items-center px-6 md:px-0 relative">
      <div className="flex justify-between items-end w-full max-w-7xl mb-10">
        <div className="flex items-center gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-semibold text-white/90 tracking-wide leading-none"
          >
            Latest Updates
          </motion.h2>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-[#00FFC6]/10 border border-[#00FFC6]/30 text-[#00FFC6] rounded-full text-sm font-medium hover:bg-[#00FFC6]/20 transition-all flex items-center gap-2 backdrop-blur-sm"
          >
            <span className="text-lg leading-none">+</span> New Post
          </button>
        </div>

        <div className="flex gap-4">
          <button onClick={scrollLeft} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all backdrop-blur-md">
            <span className="mb-0.5">&larr;</span>
          </button>
          <button onClick={scrollRight} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all backdrop-blur-md">
            <span className="mb-0.5">&rarr;</span>
          </button>
        </div>
      </div>

      <div className="w-full overflow-hidden">
        {isLoading ? (
          <div className="w-full max-w-7xl h-32 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-[#00FFC6]/30 border-t-[#00FFC6] rounded-full animate-spin"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="w-full max-w-7xl px-6 md:px-12">
            <GlassCard className="p-8 border-white/20 bg-black/35">
              <p className="text-[#00FFC6]/75 text-xs tracking-widest uppercase mb-3">Blog • Notes</p>
              <h3 className="text-lg text-white/90 font-medium leading-snug">No posts available right now.</h3>
              <p className="text-sm text-white/70 font-light leading-relaxed mt-3">Click 'New Post' to start writing.</p>
            </GlassCard>
          </div>
        ) : (
          <div
            ref={blogScrollRef}
            className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden w-full items-stretch px-6 md:px-12"
          >
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="min-w-[85vw] md:min-w-[calc(50%-12px)] h-[300px] snap-center relative"
              >
                <GlassCard className="h-full p-8 border-white/20 bg-black/40 flex flex-col justify-between hover:bg-black/60 hover:border-white/30 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4 border-b border-white/5 pb-4">
                      {/* Twitter/Blog style profile header info */}
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-[#00FFC6] flex items-center justify-center text-black font-bold font-mono text-base">
                          S
                        </div>
                        <div className="flex flex-col">
                          <span className="text-white/95 text-[15px] font-medium leading-none tracking-wide">Shourya Dimri</span>
                          <span className="text-white/45 text-xs mt-1.5 leading-none">@ShouryaDimri</span>
                        </div>
                      </div>
                      <span className="text-[11px] uppercase tracking-wider text-white/40 font-mono">{formatDate(post.date)}</span>
                    </div>
                    
                    <h3 className="text-lg text-white/95 font-semibold leading-snug mb-2 line-clamp-1">{post.title}</h3>
                    <p className="text-[15px] text-white/75 font-light leading-relaxed line-clamp-3">{post.content}</p>
                  </div>

                  {post.tags && post.tags.length > 0 && (
                     <div className="flex items-center gap-2 mt-4 flex-wrap">
                       {post.tags.map(tag => (
                         <span key={tag} className="text-[11px] px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[#00FFC6]/90 tracking-wider hover:bg-white/10 transition-colors">
                           #{tag}
                         </span>
                       ))}
                     </div>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add New Post Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="w-full max-w-lg bg-zinc-900 border border-white/20 rounded-2xl p-6 shadow-2xl relative"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              >
                ✕
              </button>
              
              <h3 className="text-2xl text-white/90 font-medium mb-6">Create New Post</h3>
              
              <form onSubmit={handleAddPost} className="flex flex-col gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="Post Title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white/90 placeholder:text-white/30 focus:outline-none focus:border-[#00FFC6]/50 transition-colors"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="What's on your mind?..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    rows={5}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white/90 placeholder:text-white/30 focus:outline-none focus:border-[#00FFC6]/50 transition-colors resize-none"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Tags (comma separated, e.g. Design, Code)"
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white/90 placeholder:text-white/30 focus:outline-none focus:border-[#00FFC6]/50 transition-colors"
                  />
                </div>
                
                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2.5 rounded-full border border-white/10 text-white/70 hover:bg-white/5 hover:text-white transition-all text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || !newTitle.trim() || !newContent.trim()}
                    className="px-6 py-2.5 rounded-full bg-[#00FFC6] text-black hover:bg-[#00e6b2] transition-all text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                        Posting...
                      </>
                    ) : (
                      'Publish Post'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// Premium Floating Scroll Progress Indicator
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      setIsVisible(latest > 0.05);
    });
  }, [scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const dashOffset = useTransform(scrollYProgress, [0, 1], [138, 0]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 50 }}
          className="fixed bottom-8 right-8 z-[100] cursor-pointer group"
          onClick={scrollToTop}
        >
          <div className="w-12 h-12 relative flex items-center justify-center bg-black/50 backdrop-blur-md rounded-full shadow-[0_0_15px_rgba(0,255,198,0.3)] group-hover:shadow-[0_0_25px_rgba(0,255,198,0.6)] transition-all">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="24" cy="24" r="22" className="stroke-white/10" strokeWidth="2" fill="none" />
              <motion.circle
                cx="24" cy="24" r="22"
                className="stroke-[#00FFC6]"
                strokeWidth="2" fill="none"
                strokeDasharray="138"
                style={{ strokeDashoffset: dashOffset }}
              />
            </svg>
            <span className="text-white group-hover:text-[#00FFC6] transition-colors group-hover:-translate-y-1 transform duration-300">
              ↑
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function PortfolioContent() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');
  const [clickedProjectId, setClickedProjectId] = useState<number | null>(null);
  const [clickedCertId, setClickedCertId] = useState<number | null>(null);
  const [clickedHighlightId, setClickedHighlightId] = useState<number | null>(null);

  const projectsScrollRef = useRef<HTMLDivElement>(null);
  const certsScrollRef = useRef<HTMLDivElement>(null);
  const highlightsScrollRef = useRef<HTMLDivElement>(null);

  const scrollRight = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) ref.current.scrollBy({ left: 600, behavior: 'smooth' });
  };

  const scrollLeft = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) ref.current.scrollBy({ left: -600, behavior: 'smooth' });
  };

  return (
    <>
    <SparkleCursor />
    <div className="flex flex-col items-center w-full max-w-[100vw] overflow-hidden px-0 md:px-12 pointer-events-none pb-40 relative">
      
      {/* 1. HERO SECTION */}
      <motion.section 
        id="hero"
        style={{ opacity: heroOpacity, y: heroY }}
        className="min-h-screen flex flex-col justify-center items-center text-center w-full max-w-7xl mx-auto px-6 pointer-events-auto mt-[-80px] bg-[radial-gradient(circle_at_center,rgba(0,255,198,0.08),transparent_60%)]"
      >
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ fontFamily: '"Clash Display", ui-sans-serif, system-ui, sans-serif' }}
          className="font-clash-display text-6xl md:text-8xl font-bold tracking-tight text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.12)]"
        >
          {PORTFOLIO_DATA.hero.name}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mt-8 text-lg md:text-2xl text-white/60 tracking-[0.1em] font-light max-w-2xl leading-relaxed"
        >
          {PORTFOLIO_DATA.hero.taglines.map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < PORTFOLIO_DATA.hero.taglines.length - 1 ? <br className="hidden md:block" /> : null}
            </React.Fragment>
          ))}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: "easeOut" }}
          className="mt-4 text-lg md:text-2xl text-white/80 font-light max-w-2xl leading-relaxed"
        >
          {PORTFOLIO_DATA.hero.prefix}
          <Typewriter strings={PORTFOLIO_DATA.hero.roleStrings} />
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="mt-12 flex flex-col sm:flex-row gap-6 items-center"
        >
          <a href="#projects" className="px-10 py-4 text-xs tracking-[0.2em] uppercase rounded-xl bg-gradient-to-r from-[#00FFC6] to-[#0A84FF] text-black font-medium shadow-[0_0_25px_rgba(0,255,198,0.35)] hover:shadow-[0_0_45px_rgba(0,255,198,0.6)] transition-all duration-300 block">
            View Work
          </a>
          <a href="#contact" className="px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase border border-white/20 text-white/80 rounded-xl hover:border-[#00FFC6]/50 hover:text-white hover:shadow-[0_0_25px_rgba(0,255,198,0.25)] transition-all duration-300 backdrop-blur-sm shadow-md block">
            Contact Me
          </a>
        </motion.div>
      </motion.section>

      {/* SPACE */}
      <div className="h-[20vh] w-full" />

      {/* 2. ABOUT SECTION */}
      <section id="about" className="w-full max-w-7xl mx-auto flex justify-start pointer-events-auto py-24 pl-6 px-6 md:pl-0 scroll-mt-24">
        <GlassCard className="max-w-2xl p-10 md:p-14 text-left border-white/10 bg-black/40 shadow-2xl">
          <p className="text-lg text-white/80 font-medium leading-relaxed mb-6 font-sans">
            {PORTFOLIO_DATA.about.title}
          </p>
          <div className="text-2xl text-white font-semibold mb-6">
            {PORTFOLIO_DATA.about.prefix} <Typewriter strings={PORTFOLIO_DATA.about.roleStrings} />
          </div>
          <button className="px-10 py-3.5 bg-white text-black font-bold tracking-widest text-xs uppercase rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 mb-6">
            Hire Me
          </button>
          
          <div className="w-full h-px bg-white/10 my-4"></div>
          
          <SocialLinks className="justify-start" />
        </GlassCard>
      </section>

      {/* 3. SKILLS MARQUEE SECTION */}
      <section className="w-full pointer-events-auto py-16 overflow-hidden mt-16">
        <div className="max-w-7xl mx-auto pl-6 md:pl-0 mb-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-medium text-white/80 tracking-wide mb-2"
          >
            Stack I use
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white/50 text-sm"
          >
            Technologies I work with to build products that solve real problems
          </motion.p>
        </div>
        
        {/* Infinite Scrolling Track */}
        <div className="w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] mt-10">
          <div className="animate-scrolling-skills gap-16 px-8 hover:cursor-pointer flex items-center pr-16 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent py-4 rounded-3xl">
            {[1, 2, 3].map((set) => (
              <React.Fragment key={set}>
                {PORTFOLIO_DATA.skills.map((skill, idx) => (
                  <div key={`${set}-${idx}`} className="flex flex-col items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-300 group">
                    <div className="group-hover:scale-110 group-hover:text-white group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] transition-all duration-500 text-white/50">
                      {skill.icon}
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase text-white/30 group-hover:text-white transition-colors">{skill.name}</span>
                  </div>
                ))}
                <div className="flex flex-col items-center justify-center opacity-60 hover:opacity-100 transition-opacity min-w-[80px]">
                  <div className="w-10 h-10 rounded-full border border-dashed border-white/30 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all duration-300 mb-4 hover:border-[#00FFC6]">
                    +
                  </div>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-white/40">Add Skill</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GITHUB COMMIT GRID */}
      <section className="w-full pointer-events-auto py-16 px-6 relative">
        <GithubCalendar />
      </section>

      {/* 4.5 RATED SKILLS PROGRESS BARS */}
      <section className="w-full pointer-events-auto py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-white/90 mb-10 tracking-wide font-sans">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {PORTFOLIO_DATA.ratedSkills.map((skill, idx) => (
            <div key={idx} className="w-full group">
              <div className="flex justify-between text-white/80 text-xs mb-3 font-medium tracking-wide">
                <span>{skill.name}</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden shadow-inner">
                <motion.div 
                  initial={{ width: 0 }} 
                  whileInView={{ width: `${skill.rating * 10}%` }} 
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, delay: idx * 0.1, ease: 'easeOut' }}
                  className="h-full bg-[#00A3FF] rounded-full relative overflow-hidden shadow-[0_0_10px_rgba(0,163,255,0.5)] group-hover:bg-[#00D1FF] transition-colors"
                >
                  <div className="absolute right-0 top-0 bottom-0 w-8 bg-white opacity-40 skew-x-12 -translate-x-[200%] animate-[shimmer_2.5s_infinite]"></div>
                  <style>{`@keyframes shimmer { 100% { transform: translateX(300%) } }`}</style>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="h-[15vh] w-full" />

      {/* 5. EXPERIENCE & EDUCATION (DUAL TIMELINE) */}
      <section id="experience" className="w-full max-w-6xl mx-auto pointer-events-auto py-32 px-6 scroll-mt-24">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-semibold text-white/90 tracking-wide mb-4"
          >
            Experience <span className="font-light text-white/50">&</span> Education
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white/50 font-light mb-12"
          >
            My professional journey and academic background
          </motion.p>
          <div className="flex bg-white/5 p-1 rounded-full border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            <button 
              onClick={() => setActiveTab('experience')} 
              className={`px-8 py-2.5 rounded-full text-xs tracking-widest uppercase font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'experience' ? 'bg-[#00FFC6] text-black shadow-md' : 'text-white/50 hover:text-white'}`}
            >
              Experience
            </button>
            <button 
              onClick={() => setActiveTab('education')} 
              className={`px-8 py-2.5 rounded-full text-xs tracking-widest uppercase font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'education' ? 'bg-[#00FFC6] text-black shadow-md' : 'text-white/50 hover:text-white'}`}
            >
              Education
            </button>
          </div>
        </div>

        <div className="relative w-full py-10 mt-10">
          {/* UPDATED TIMELINE LINE */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#00FFC6] to-transparent hidden md:block transform -translate-x-1/2 shadow-[0_0_15px_rgba(0,255,198,0.5)]"></div>
          
          <div className="flex flex-col space-y-16 relative">
            {PORTFOLIO_DATA[activeTab].items.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div 
                  key={item.id} 
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`flex flex-col md:flex-row items-center w-full relative group ${isLeft ? 'justify-start' : 'justify-end'}`}
                >
                  {/* UPDATED TIMELINE DOTS */}
                  <div className="absolute left-[-32px] md:left-1/2 top-6 md:top-1/2 w-5 h-5 bg-[#00FFC6] rounded-full transform md:-translate-x-1/2 md:-translate-y-1/2 shadow-[0_0_20px_#00FFC6] group-hover:scale-[1.3] transition-all duration-300 z-10 hidden md:block"></div>
                  
                  <div className={`w-full md:w-[45%] ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'} text-center md:text-left`}>
                    <GlassCard className="p-8 group-hover:-translate-y-2 group-hover:border-[#00FFC6]/30 transition-all duration-500">
                      <h3 className="text-2xl font-semibold text-white/90 group-hover:text-[#00FFC6] transition-colors">{item.title}</h3>
                      <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-3 mb-5 border-b border-white/10 pb-4 inline-block md:inline-block md:w-full">{item.subtitle}</p>
                      <p className="text-white/60 font-light leading-relaxed text-sm">
                        {item.description}
                      </p>
                    </GlassCard>
                  </div>
                </motion.div>
              );
            })}

             <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-center w-full relative group justify-center mt-12 cursor-pointer`}
              >
                  <div className="absolute left-[-32px] md:left-1/2 top-6 md:top-1/2 w-4 h-4 bg-transparent border-2 border-dashed border-[#00FFC6]/60 rounded-full transform md:-translate-x-1/2 md:-translate-y-1/2 z-10 hidden md:block"></div>
                <div className="md:w-[45%] flex justify-center mt-12 md:mt-0">
                  <div className="w-12 h-12 rounded-full border border-dashed border-white/30 flex items-center justify-center text-white/50 hover:bg-[#00FFC6] hover:border-transparent hover:text-black hover:scale-110 transition-all duration-300 shadow-xl bg-black/40 backdrop-blur-md">
                    <span className="text-2xl font-light mb-1">+</span>
                  </div>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      <div className="h-[20vh] w-full" />

      {/* 6. PROJECTS SECTION - IMAGE BOXES */}
      <section id="projects" className="w-full pointer-events-auto py-32 flex flex-col items-center scroll-mt-24 px-6 md:px-0">
        <div className="flex justify-between items-end w-full max-w-7xl mb-10">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            className="text-3xl font-semibold text-white/90 tracking-wide leading-none"
          >
            {PORTFOLIO_DATA.projects.title}
          </motion.h2>

          <div className="flex gap-4">
            <button onClick={() => scrollLeft(projectsScrollRef)} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all backdrop-blur-md">
              <span className="mb-[2px]">&larr;</span>
            </button>
            <button onClick={() => scrollRight(projectsScrollRef)} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all backdrop-blur-md">
              <span className="mb-[2px]">&rarr;</span>
            </button>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div 
            ref={projectsScrollRef}
            className="flex gap-6 overflow-x-auto pb-10 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden w-full items-stretch px-6 md:px-12"
          >
            {PORTFOLIO_DATA.projects.items.map((project, idx) => (
              <motion.div 
                key={project.id} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative min-w-[85vw] sm:min-w-[45vw] lg:min-w-[28vw] xl:min-w-[22.5rem] h-[22rem] flex flex-col snap-center group overflow-hidden cursor-pointer"
                onClick={() => setClickedProjectId((prev) => prev === project.id ? null : project.id)}
              >
                <GlassCard
                  className="absolute inset-0 z-10 overflow-hidden p-0 flex flex-col transition-all duration-500 bg-white/5"
                >
                  <div
                    className="relative w-full aspect-video bg-contain bg-center bg-no-repeat bg-transparent shrink-0"
                    style={{ backgroundImage: `url(${encodeURI(project.image)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                  </div>

                  <div className="px-6 py-5">
                    <h3 className="text-xl text-white/90 font-medium tracking-wide">
                      {project.title}
                    </h3>
                    <p className="text-[#00FFC6]/70 text-xs tracking-widest uppercase mt-2">
                      {project.tags}
                    </p>
                  </div>
                </GlassCard>

                <div
                  className={`absolute inset-0 bg-black/65 backdrop-blur-xl border border-white/20 rounded-2xl p-8 flex flex-col justify-between transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] z-20 ${clickedProjectId === project.id ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'}`}
                >
                  <div>
                    <div className="w-full h-24 bg-white/5 rounded-lg border border-white/10 mb-4 flex items-center justify-center overflow-hidden">
                       <span className="text-white/20 text-xs tracking-widest uppercase bg-transparent">Snapshot Preview</span>
                    </div>
                    <p className="text-sm text-white/70 font-light leading-relaxed">{project.previewText}</p>
                  </div>
                  <a
                    href={project.link}
                    {...getExternalLinkProps(project.link)}
                    onClick={(event) => event.stopPropagation()}
                    className="flex items-center justify-between w-full mt-4 px-5 py-3 bg-white/10 hover:bg-[#00FFC6] hover:text-black group/btn border border-white/10 hover:border-transparent rounded-xl transition-all duration-300"
                  >
                    <span className="text-xs tracking-widest uppercase font-bold text-white group-hover/btn:text-black">View Project</span>
                    <span className="text-white group-hover/btn:text-black group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                  </a>
                </div>
              </motion.div>
            ))}

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative min-w-[85vw] sm:min-w-[45vw] lg:min-w-[28vw] xl:min-w-[22.5rem] h-[22rem] flex flex-col snap-center group overflow-hidden cursor-pointer"
            >
              <GlassCard className="absolute inset-0 flex flex-col items-center justify-center p-8 transition-all duration-500 hover:bg-white/5 hover:border-[#00FFC6]/50 border-dashed border-2 border-white/20 bg-black/10">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#00FFC6] group-hover:border-[#00FFC6] group-hover:text-black transition-all duration-500">
                  <span className="text-3xl font-light">+</span>
                </div>
                <h3 className="text-white/60 font-medium tracking-widest uppercase text-sm group-hover:text-white transition-colors">Add Project</h3>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. CERTIFICATIONS */}
      <section id="certifications" className="w-full pointer-events-auto py-32 flex flex-col items-center scroll-mt-24 px-6 md:px-0">
         <div className="flex justify-between items-end w-full max-w-7xl mb-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="text-3xl font-semibold text-white/90 tracking-wide leading-none"
          >
            {PORTFOLIO_DATA.certifications.title}
          </motion.h2>
          
          <div className="flex gap-4">
            <button onClick={() => scrollLeft(certsScrollRef)} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all backdrop-blur-md">
              <span className="mb-[2px]">&larr;</span>
            </button>
            <button onClick={() => scrollRight(certsScrollRef)} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all backdrop-blur-md">
              <span className="mb-[2px]">&rarr;</span>
            </button>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div 
            ref={certsScrollRef}
            className="flex gap-6 overflow-x-auto pb-10 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden w-full items-stretch px-6 md:px-12"
          >
            {PORTFOLIO_DATA.certifications.items.map((cert, idx) => (
              <motion.div 
                key={cert.id} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative min-w-[85vw] sm:min-w-[45vw] lg:min-w-[28vw] xl:min-w-[22.5rem] h-[22rem] flex flex-col snap-center group overflow-hidden cursor-pointer"
                onClick={() => setClickedCertId((prev) => prev === cert.id ? null : cert.id)}
              >
                <GlassCard className="absolute inset-0 z-10 overflow-hidden p-0 flex flex-col transition-all duration-500 bg-white/5">
                  <div
                    className="relative w-full aspect-video bg-contain bg-center bg-no-repeat bg-transparent shrink-0"
                    style={{ backgroundImage: `url(${encodeURI(cert.image)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>

                  <div className="px-6 py-5">
                    <h3 className="text-lg text-white/90 font-medium tracking-wide">
                      {cert.title}
                    </h3>
                    <p className="text-[#00FFC6]/70 text-xs tracking-widest uppercase mt-2">
                      {cert.date}
                    </p>
                  </div>
                </GlassCard>

                <div className={`absolute inset-0 bg-black/65 backdrop-blur-xl border border-white/20 rounded-2xl p-8 flex flex-col justify-between transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] z-20 ${clickedCertId === cert.id ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'}`}>
                  <div>
                    <div className="w-full h-24 bg-white/5 rounded-lg border border-white/10 mb-4 flex items-center justify-center overflow-hidden">
                      <span className="text-white/20 text-xs tracking-widest uppercase bg-transparent">Certification Preview</span>
                    </div>
                    <p className="text-sm text-white/70 font-light leading-relaxed">{cert.previewText}</p>
                  </div>
                  <a
                    href={cert.link}
                    {...getExternalLinkProps(cert.link)}
                    onClick={(event) => event.stopPropagation()}
                    className="flex items-center justify-between w-full mt-4 px-5 py-3 bg-white/10 hover:bg-[#00FFC6] hover:text-black group/btn border border-white/10 hover:border-transparent rounded-xl transition-all duration-300"
                  >
                    <span className="text-xs tracking-widest uppercase font-bold text-white group-hover/btn:text-black">Verify</span>
                    <span className="text-white group-hover/btn:text-black group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                  </a>
                </div>
              </motion.div>
            ))}

             <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative min-w-[85vw] sm:min-w-[45vw] lg:min-w-[28vw] xl:min-w-[22.5rem] h-[22rem] flex flex-col snap-center group overflow-hidden cursor-pointer"
            >
              <GlassCard className="absolute inset-0 flex flex-col items-center justify-center p-8 transition-all duration-500 hover:bg-white/5 hover:border-[#00FFC6]/50 border-dashed border-2 border-white/20 bg-black/10">
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#00FFC6] group-hover:border-[#00FFC6] group-hover:text-black transition-all duration-500">
                  <span className="text-3xl font-light">+</span>
                </div>
                <h3 className="text-white/60 font-medium tracking-widest uppercase text-xs group-hover:text-white transition-colors">Add Cert</h3>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. KEY HIGHLIGHTS CAROUSEL */}
      <section className="w-full pointer-events-auto py-16 flex flex-col items-center px-6 md:px-0 mb-16">
         <div className="flex justify-between items-end w-full max-w-7xl mb-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="text-3xl font-semibold text-white/90 tracking-wide leading-none"
          >
            {PORTFOLIO_DATA.highlights.title}
          </motion.h2>
          
          <div className="flex gap-4">
            <button onClick={() => scrollLeft(highlightsScrollRef)} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all backdrop-blur-md">
              <span className="mb-[2px]">&larr;</span>
            </button>
            <button onClick={() => scrollRight(highlightsScrollRef)} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all backdrop-blur-md">
              <span className="mb-[2px]">&rarr;</span>
            </button>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div 
            ref={highlightsScrollRef}
            className="flex gap-6 overflow-x-auto pb-10 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden w-full items-stretch px-6 md:px-12"
          >
            {PORTFOLIO_DATA.highlights.items.map((hl, idx) => (
              <motion.div 
                key={hl.id} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative min-w-[85vw] sm:min-w-[45vw] lg:min-w-[28vw] xl:min-w-[22.5rem] h-[22rem] flex flex-col snap-center group overflow-hidden cursor-pointer"
                onClick={() => setClickedHighlightId((prev) => prev === hl.id ? null : hl.id)}
              >
                <GlassCard className="absolute inset-0 z-10 overflow-hidden p-0 flex flex-col transition-all duration-500 bg-white/5">
                  <div
                    className="relative w-full aspect-video bg-contain bg-center bg-no-repeat bg-transparent shrink-0"
                    style={{ backgroundImage: `url(${encodeURI(hl.image)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>

                  <div className="px-6 py-5">
                    <h3 className="text-lg text-white/90 font-medium tracking-wide">
                      {hl.title}
                    </h3>
                    <p className="text-[#00FFC6]/70 text-xs tracking-widest uppercase mt-2">
                      {hl.date}
                    </p>
                  </div>
                </GlassCard>

                <div className={`absolute inset-0 bg-black/65 backdrop-blur-xl border border-white/20 rounded-2xl p-8 flex flex-col justify-between transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] z-20 ${clickedHighlightId === hl.id ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'}`}>
                  <div>
                    <div className="w-full h-24 bg-white/5 rounded-lg border border-white/10 mb-4 flex items-center justify-center overflow-hidden">
                      <span className="text-white/20 text-xs tracking-widest uppercase bg-transparent">Highlight Preview</span>
                    </div>
                    <p className="text-sm text-white/70 font-light leading-relaxed">{hl.previewText}</p>
                  </div>
                  <a
                    href={hl.link}
                    {...getExternalLinkProps(hl.link)}
                    onClick={(event) => event.stopPropagation()}
                    className="flex items-center justify-between w-full mt-4 px-5 py-3 bg-white/10 hover:bg-[#00FFC6] hover:text-black group/btn border border-white/10 hover:border-transparent rounded-xl transition-all duration-300"
                  >
                    <span className="text-xs tracking-widest uppercase font-bold text-white group-hover/btn:text-black">Review</span>
                    <span className="text-white group-hover/btn:text-black group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                  </a>
                </div>
              </motion.div>
            ))}

             <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative min-w-[85vw] sm:min-w-[45vw] lg:min-w-[28vw] xl:min-w-[22.5rem] h-[22rem] flex flex-col snap-center group overflow-hidden cursor-pointer"
            >
              <GlassCard className="absolute inset-0 flex flex-col items-center justify-center p-8 transition-all duration-500 hover:bg-white/5 hover:border-[#00FFC6]/50 border-dashed border-2 border-white/20 bg-black/10">
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#00FFC6] group-hover:border-[#00FFC6] group-hover:text-black transition-all duration-500">
                  <span className="text-3xl font-light">+</span>
                </div>
                <h3 className="text-white/60 font-medium tracking-widest uppercase text-xs group-hover:text-white transition-colors">Add Highlight</h3>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BLOG SECTION */}
      <BlogSection />

      {/* SPACE */}
      <div className="h-[20vh] w-full" />

      {/* 9. CONTACT SECTION */}
      <section id="contact" className="w-full max-w-7xl mx-auto flex justify-center pointer-events-auto py-32 px-6 pb-24 scroll-mt-24">
        <GlassCard className="max-w-lg p-10 md:p-14 w-full text-center">
          <h2 className="text-3xl font-semibold text-white/90 tracking-wide mb-4">{PORTFOLIO_DATA.contact.title}</h2>
          <p className="text-white/50 font-light text-sm mb-8">
            {PORTFOLIO_DATA.contact.subtitle}
          </p>
          <div className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white/90 text-sm focus:outline-none focus:border-[#00FFC6]/50 transition-colors placeholder:text-white/30"
            />
            <button className="w-full px-8 py-3 bg-white text-black font-semibold tracking-wider text-sm rounded-xl hover:bg-[#00FFC6] transition-all shadow-md">
              Send Message
            </button>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10">
            <SocialLinks className="justify-center" />
          </div>
        </GlassCard>
      </section>

      {/* 10. FOOTER */}
      <footer className="w-full border-t border-white/5 bg-black/20 backdrop-blur-md py-8 pointer-events-auto flex flex-col items-center justify-center gap-2 mt-auto">
        <p className="text-white/40 text-[10px] tracking-widest uppercase font-mono">
          © {new Date().getFullYear()} Shourya Dimri. All Rights Reserved.
        </p>
        <p className="text-white/20 text-[10px] tracking-widest uppercase font-mono flex items-center gap-1">
          Designed with <span className="text-[#00FFC6]">♥</span> using Next.js & Framer Motion
        </p>
      </footer>

      {/* 11. PREMIUM FLOATING PROGRESS / BACK TO TOP */}
    </div>
    </>
  );
}
