'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TypeAnimation } from 'react-type-animation';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  ArrowRight,
  MapPin,
  Code2,
  Cpu,
  Database,
  Layers,
  Box,
  Wrench,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Send,
  Globe,
  Clock,
  X,
  Briefcase,
  Smartphone,
  Server,
  Cloud,
  CheckCircle2,
  Calendar,
  User,
  Terminal,
  ChartCandlestick,
  Award,
  CloudCog,
  ChevronRight
} from 'lucide-react';
import SectionWrapper from '@/src/components/SectionWrapper';
import { PERSONAL_DETAILS, PROJECTS, SKILLS, EXPERIENCES } from '@/src/utils/constants';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EMAIL ACTION MODAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function EmailModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(PERSONAL_DETAILS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PERSONAL_DETAILS.email
  )}&su=${encodeURIComponent('Hello Harini - Full Stack Developer Inquiry')}`;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass rounded-2xl p-6 sm:p-8 max-w-md w-full border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#12121c]/95 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg transition-colors"
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Mail size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Send an Email</h3>
            <p className="text-xs text-slate-500 dark:text-white/50">Choose how you&apos;d like to reach out</p>
          </div>
        </div>

        {/* Email Address Box with Copy */}
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 mb-6 font-mono text-sm">
          <span className="text-slate-800 dark:text-white font-medium select-all break-all">
            {PERSONAL_DETAILS.email}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white text-xs hover:border-indigo-500 transition-colors flex-shrink-0"
            title="Copy email"
          >
            {copied ? (
              <>
                <Check size={13} className="text-green-500" />
                <span className="text-green-600 dark:text-green-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={13} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Action Options */}
        <div className="space-y-3">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-indigo-500/25 transition-all hover:-translate-y-0.5"
          >
            <span className="flex items-center gap-2.5">
              <Send size={16} /> Open in Gmail (Web Browser)
            </span>
            <ExternalLink size={15} />
          </a>
        </div>

        <p className="text-[11px] text-center text-slate-400 dark:text-white/40 mt-5">
          Tip: &quot;Open in Gmail&quot; works instantly in your browser without requiring any desktop app.
        </p>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HERO SECTION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HeroSection({ onOpenEmail }: { onOpenEmail: () => void }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-[#0a0a0f] transition-colors duration-300"
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/15 dark:bg-indigo-500/20 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/15 dark:bg-purple-500/20 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: '1s' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-[80px]" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Available for opportunities
            </div>

            {/* Name */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-4 leading-tight tracking-tight">
              Hi, I&apos;m <span className="gradient-text">Harini</span>
            </h1>

            {/* Type Animation */}
            <div className="text-xl sm:text-2xl text-slate-600 dark:text-white/60 font-mono mb-6 h-9">
              <TypeAnimation
                sequence={[
                  'Full Stack Developer',
                  2000,
                  'React.js Specialist',
                  2000,
                  'Next.js Engineer',
                  2000,
                  'Node.js Backend Dev',
                  2000,
                  'NestJS API Builder',
                  2000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-indigo-600 dark:text-indigo-400 font-semibold"
              />
            </div>

            {/* Description */}
            <p className="text-slate-600 dark:text-white/60 text-lg leading-relaxed max-w-xl mb-10">
              I build{' '}
              <span className="text-slate-900 dark:text-white font-semibold">scalable, modern web applications</span>{' '}
              from ground up — crafting clean APIs, intuitive UIs, and immersive 3D experiences with React, Next.js,
              Node.js &amp; NestJS.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                View My Projects <ArrowRight size={16} />
              </Link>
              <a
                href={PERSONAL_DETAILS.resume}
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-200/70 hover:bg-slate-300/70 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <Download size={16} /> Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <a
                href={PERSONAL_DETAILS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 dark:text-white/50 dark:hover:text-indigo-400 transition-colors text-sm"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href={PERSONAL_DETAILS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 dark:text-white/50 dark:hover:text-indigo-400 transition-colors text-sm"
              >
                <Github size={16} /> GitHub
              </a>
              <button
                type="button"
                onClick={onOpenEmail}
                className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 dark:text-white/50 dark:hover:text-indigo-400 transition-colors text-sm cursor-pointer"
              >
                <Mail size={16} /> Email
              </button>
            </div>
          </div>

          {/* Right: Profile Image */}
          <div className="flex-shrink-0 relative">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 opacity-20 blur-2xl scale-110" />
              {/* Gradient border ring */}
              <div className="absolute inset-0 rounded-full p-[3px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
                <div className="w-full h-full rounded-full bg-slate-50 dark:bg-[#0a0a0f]" />
              </div>
              {/* Profile image */}
              <Image
                src="/home-without-bg.png"
                alt="Harini Thangavel - Full Stack Developer"
                fill
                className="object-cover rounded-full p-[4px]"
                quality={100}
                priority
              />
              {/* Floating badge: location */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#111] border border-slate-200 dark:border-white/10 rounded-full text-slate-700 dark:text-white/70 text-xs whitespace-nowrap shadow-md dark:shadow-xl">
                <MapPin size={12} className="text-indigo-500 dark:text-indigo-400" /> Chennai, India
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-20">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-slate-700 dark:text-white/30 dark:hover:text-white/60 transition-colors animate-bounce"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-5 h-8 border border-slate-300 dark:border-white/20 rounded-full flex justify-center pt-1.5">
              <div className="w-1 h-2 bg-indigo-500 dark:bg-indigo-400 rounded-full animate-bounce" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// INFINITE SKILLS TICKER / MARQUEE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const TICKER_SKILLS = [
  { name: 'React.js', icon: <Code2 size={16} className="text-cyan-400" /> },
  { name: 'Next.js 15', icon: <Globe size={16} className="text-indigo-400" /> },
  { name: 'TypeScript', icon: <Code2 size={16} className="text-blue-400" /> },
  { name: 'Node.js', icon: <Server size={16} className="text-emerald-400" /> },
  { name: 'NestJS', icon: <Cpu size={16} className="text-rose-400" /> },
  { name: 'Three.js 3D', icon: <Box size={16} className="text-pink-400" /> },
  { name: 'React Native', icon: <Smartphone size={16} className="text-purple-400" /> },
  { name: 'MySQL', icon: <Database size={16} className="text-sky-400" /> },
  { name: 'Prisma ORM', icon: <Layers size={16} className="text-teal-400" /> },
  { name: 'RabbitMQ', icon: <Layers size={16} className="text-orange-400" /> },
  { name: 'Generative AI', icon: <Sparkles size={16} className="text-yellow-400" /> },
  { name: 'AWS S3', icon: <Cloud size={16} className="text-amber-400" /> },
  { name: 'Tailwind CSS', icon: <Code2 size={16} className="text-cyan-300" /> },
  { name: 'REST APIs', icon: <Server size={16} className="text-violet-400" /> },
  { name: 'Git & GitHub', icon: <Terminal size={16} className="text-emerald-300" /> }
];

function SkillsTicker() {
  // Duplicate array for seamless infinite looping
  const duplicated = [...TICKER_SKILLS, ...TICKER_SKILLS];

  return (
    <div className="relative py-6 bg-slate-100/90 dark:bg-[#07070d] border-y border-slate-200/80 dark:border-white/10 overflow-hidden select-none">
      {/* Left & Right gradient masks for smooth fade-in/fade-out edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 z-10 bg-gradient-to-r from-slate-100 dark:from-[#07070d] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 z-10 bg-gradient-to-l from-slate-100 dark:from-[#07070d] to-transparent pointer-events-none" />
      <div className="text-center align-center mb-4">
        <p className="text-indigo-600  dark:text-indigo-400 text-md font-mono tracking-widest uppercase">
          Stacks in Motion
        </p>
      </div>
      <div className="flex animate-marquee items-center gap-4">
        {duplicated.map((skill, index) => (
          <div
            key={`${skill.name}-${index}`}
            className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 shadow-sm hover:border-indigo-500/40 hover:bg-white dark:hover:bg-white/10 transition-all flex-shrink-0 cursor-default group"
          >
            <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
              {skill.icon}
            </div>
            <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ABOUT SECTION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 bg-slate-100/60 dark:bg-[#080810] transition-colors duration-300 relative overflow-hidden"
    >
      {/* Background ambient decorative glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionWrapper>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <User size={13} className="text-indigo-500" />
              About Me
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mt-3">
              Crafting Digital <span className="gradient-text">Experiences</span>
            </h2>
            <p className="text-slate-600 dark:text-white/50 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Full Stack Engineer specializing in modern web &amp; mobile app development, scalable backend
              microservices, real-time 3D web, and enterprise AI integrations.
            </p>
          </div>
        </SectionWrapper>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Who I Am & Professional Profile */}
          <SectionWrapper className="lg:col-span-7 flex">
            <div className="glass rounded-3xl p-7 sm:p-9 flex flex-col justify-between border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/30 transition-all duration-300 shadow-xl relative overflow-hidden group w-full">
              {/* Subtle card glow */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/20 transition-all" />

              <div className="space-y-5 relative z-10">
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200/60 dark:border-white/5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-medium">
                    <Sparkles size={13} className="text-indigo-500" />
                    <span>Full-Stack &amp; App Engineer</span>
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-white/40 flex items-center gap-1.5">
                    <MapPin size={12} className="text-indigo-500" /> Chennai, India
                  </span>
                </div>

                {/* Lead Intro based on resume */}
                <p className="text-slate-800 dark:text-slate-100 text-base sm:text-lg font-medium leading-relaxed">
                  I&apos;m a results-driven{' '}
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold">Full Stack Developer</span> with{' '}
                  <span className="text-slate-900 dark:text-white font-semibold">
                    4+ years of professional experience
                  </span>{' '}
                  building, deploying, and maintaining high-performance web and mobile applications across enterprise
                  frontend and distributed backend architectures.
                </p>

                {/* Core Domains: Web, Mobile, Cloud, AI */}
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  My journey spans end-to-end software engineering — from building responsive web apps with{' '}
                  <span className="text-slate-900 dark:text-white font-medium">React.js &amp; Next.js</span> and
                  cross-platform mobile apps with{' '}
                  <span className="text-slate-900 dark:text-white font-medium">React Native</span>, to engineering
                  real-time 3D visualizers with{' '}
                  <span className="text-slate-900 dark:text-white font-medium">Three.js</span>, and architecting
                  resilient microservices &amp; event-driven APIs with{' '}
                  <span className="text-slate-900 dark:text-white font-medium">
                    Node.js, NestJS, RabbitMQ, Prisma ORM, and MySQL
                  </span>
                  .
                </p>

                {/* Mindset & Value Add */}
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  Holding an <span className="text-slate-900 dark:text-white font-medium">M.Tech in Data Science</span>,
                  I leverage an analytical, solutions-first mindset to incorporate Generative AI into internal business
                  workflows, optimize database queries, integrate AWS S3/DigitalOcean cloud storage, and maintain
                  rigorous CI/CD zero-downtime production deployments.
                </p>

                {/* What I Deliver / Pillars */}
                <div className="pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-white/40 mb-3">
                    Core Technical Pillars
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 hover:border-indigo-500/30 transition-all">
                      <div className="flex items-center gap-2.5 mb-1 text-slate-800 dark:text-white font-medium text-xs sm:text-sm">
                        <Code2 size={16} className="text-indigo-500 flex-shrink-0" />
                        <span>Web Development</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-500 dark:text-white/50 leading-relaxed">
                        React.js, Next.js 15, TypeScript, Tailwind CSS, pixel-perfect and responsive UIs.
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 hover:border-purple-500/30 transition-all">
                      <div className="flex items-center gap-2.5 mb-1 text-slate-800 dark:text-white font-medium text-xs sm:text-sm">
                        <Smartphone size={16} className="text-purple-500 flex-shrink-0" />
                        <span>App Development</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-500 dark:text-white/50 leading-relaxed">
                        Cross-platform mobile apps with React Native, state management &amp; mobile workflows.
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 hover:border-pink-500/30 transition-all">
                      <div className="flex items-center gap-2.5 mb-1 text-slate-800 dark:text-white font-medium text-xs sm:text-sm">
                        <Server size={16} className="text-pink-500 flex-shrink-0" />
                        <span>Backend &amp; Microservices</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-500 dark:text-white/50 leading-relaxed">
                        Node.js, NestJS, Express, RabbitMQ queues, Prisma ORM, MySQL query tuning.
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 hover:border-emerald-500/30 transition-all">
                      <div className="flex items-center gap-2.5 mb-1 text-slate-800 dark:text-white font-medium text-xs sm:text-sm">
                        <Box size={16} className="text-emerald-500 flex-shrink-0" />
                        <span>3D Interactive &amp; Gen AI</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-500 dark:text-white/50 leading-relaxed">
                        Three.js real-time visualizers, Generative AI GPT platforms &amp; automation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Stats Cards */}
              <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-slate-200/80 dark:border-white/10 relative z-10">
                <div className="glass rounded-xl p-3 text-center border border-slate-200/60 dark:border-white/5 hover:border-indigo-500/30 transition-all">
                  <div className="text-2xl sm:text-3xl font-extrabold gradient-text">4+</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 dark:text-white/60 font-medium mt-1">
                    Years Experience
                  </div>
                </div>
                <div className="glass rounded-xl p-3 text-center border border-slate-200/60 dark:border-white/5 hover:border-purple-500/30 transition-all">
                  <div className="text-2xl sm:text-3xl font-extrabold gradient-text">10+</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 dark:text-white/60 font-medium mt-1">
                    Projects Delivered
                  </div>
                </div>
                <div className="glass rounded-xl p-3 text-center border border-slate-200/60 dark:border-white/5 hover:border-pink-500/30 transition-all">
                  <div className="text-2xl sm:text-3xl font-extrabold gradient-text">3</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 dark:text-white/60 font-medium mt-1">
                    Tier-1 Companies
                  </div>
                </div>
              </div>
            </div>
          </SectionWrapper>

          {/* Right Column: Key Domains & Technical Competencies */}
          <SectionWrapper className="lg:col-span-5 flex">
            <div className="w-full flex flex-col justify-between space-y-5">
              {/* Card 1: What I Bring to a Team */}
              <div className="glass rounded-3xl p-6 sm:p-7 border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/30 transition-all duration-300 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      What I Bring to the Team
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-white/50">Full ownership from idea to production</p>
                  </div>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-900 dark:text-white">End-to-End Delivery:</strong> Seamless bridge
                      between front-end aesthetics, mobile interfaces, and high-load backend pipelines.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-900 dark:text-white">Performance-First Mindset:</strong> Database
                      query indexing, caching strategies, and event queues via RabbitMQ.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500 mt-2 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-900 dark:text-white">Agile &amp; Clean Standards:</strong> Active
                      code reviewer, automated CI/CD believer, achieving 100% on-time sprint milestones.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Card 2: Academic & Education */}
              <div className="glass rounded-3xl p-6 sm:p-7 border border-slate-200/80 dark:border-white/10 hover:border-purple-500/30 transition-all duration-300 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                      <Layers size={20} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        Education &amp; Background
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-white/50">Strong computational foundation</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div className="p-3 rounded-xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/60 dark:border-white/5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">M.Tech — Data Science</span>
                      <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold bg-indigo-500/10 px-2 py-0.5 rounded-full">
                        CGPA: 8.7/10
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-white/50 mt-1">
                      Kumaraguru College of Technology (2019 – 2021)
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/60 dark:border-white/5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        B.Tech — Information Technology
                      </span>
                      <span className="text-[11px] font-mono text-purple-600 dark:text-purple-400 font-semibold bg-purple-500/10 px-2 py-0.5 rounded-full">
                        CGPA: 7.5/10
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-white/50 mt-1">
                      Kumaraguru College of Technology (2015 – 2019)
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3: Quick Action Banner */}
              <div className="glass rounded-3xl p-5 border border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-4 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Looking for my full career journey?
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-white/60">
                    Explore work at Nibav Lifts, Tekonika &amp; BYJU&apos;S
                  </p>
                </div>
                <Link
                  href="#experience"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all whitespace-nowrap"
                >
                  Experience <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </SectionWrapper>
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EXPERIENCE SECTION (INTERACTIVE SCROLL & CAROUSEL SHOWCASE)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ExperienceSection() {
  const [activeExp, setActiveExp] = useState(0);

  // Automatically track which experience card is in viewport on scroll
  useEffect(() => {
    const handleScroll = () => {
      EXPERIENCES.forEach((_, idx) => {
        const el = document.getElementById(`exp-card-${idx}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the card is in the central viewing viewport area
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.25) {
            setActiveExp(idx);
          }
        }
      });
    };

    // Also listen to hash changes (e.g. clicking "Experience" in header)
    const handleHash = () => {
      if (window.location.hash === '#experience') {
        setActiveExp(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleHash);

    // Initial check
    handleScroll();
    handleHash();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);

  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-[#0a0a0f] transition-colors duration-300 relative">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 right-5 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-5 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionWrapper>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <Briefcase size={13} className="text-indigo-500" />
              Career Journey
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
              Professional <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-slate-600 dark:text-white/60 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Scroll through the milestones or select any company to see my role, impact, and technology stack.
            </p>
          </div>
        </SectionWrapper>

        {/* 2-Column Interactive Card Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Company Switcher & Progress Navigation */}
          <div className="lg:col-span-4 space-y-3.5 sticky top-28 z-20">
            <div className="p-2 rounded-2xl glass border border-slate-200/80 dark:border-white/10 shadow-lg space-y-2">
              {EXPERIENCES.map((exp, idx) => {
                const isActive = activeExp === idx;
                return (
                  <button
                    key={exp.company}
                    type="button"
                    onClick={() => {
                      setActiveExp(idx);
                      const el = document.getElementById(`exp-card-${idx}`);
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-[1.02]'
                        : 'hover:bg-slate-100 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-200/80 dark:bg-white/10 text-slate-600 dark:text-white/60 group-hover:bg-indigo-500/10 group-hover:text-indigo-500'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <h4
                          className={`font-bold text-sm sm:text-base ${isActive ? 'text-white' : 'text-slate-900 dark:text-white'}`}
                        >
                          {exp.company}
                        </h4>
                        <p className={`text-xs ${isActive ? 'text-white/80' : 'text-slate-500 dark:text-white/50'}`}>
                          {exp.period}
                        </p>
                      </div>
                    </div>

                    <ChevronRight
                      size={16}
                      className={`transition-transform duration-200 ${
                        isActive
                          ? 'translate-x-1 text-white'
                          : 'opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Quick Summary Pill */}
            <div className="p-4 rounded-2xl glass border border-slate-200/80 dark:border-white/10 text-xs text-slate-600 dark:text-white/60 space-y-2">
              <div className="flex items-center justify-between">
                <span>Total Work Experience</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono">5+ Years</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Companies Contributed</span>
                <span className="font-bold text-purple-600 dark:text-purple-400 font-mono">3 Companies</span>
              </div>
            </div>
          </div>

          {/* Right Column: Scrolling Cards (Auto-activates current in view) */}
          <div className="lg:col-span-8 space-y-8">
            {EXPERIENCES.map((exp, idx) => {
              const isActive = activeExp === idx;
              return (
                <div
                  key={exp.company}
                  id={`exp-card-${idx}`}
                  onMouseEnter={() => setActiveExp(idx)}
                  className={`glass rounded-3xl p-7 sm:p-9 border transition-all duration-300 relative overflow-hidden ${
                    isActive
                      ? 'border-indigo-500/50 shadow-2xl shadow-indigo-500/10 ring-1 ring-indigo-500/30'
                      : 'border-slate-200/80 dark:border-white/10 opacity-90 hover:opacity-100'
                  }`}
                >
                  {/* Top glowing accent strip */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-40'
                    }`}
                  />

                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-slate-200/70 dark:border-white/10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                          0{idx + 1}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                          {exp.company}
                        </h3>
                        {exp.badge && (
                          <span className="px-3 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400">
                            {exp.badge}
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-white/70">
                          {exp.type}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 dark:text-white/60">
                        <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-base sm:text-lg">
                          {exp.role}
                        </span>
                        <span className="flex items-center gap-1.5 text-slate-500 dark:text-white/50">
                          <MapPin size={13} className="text-indigo-500" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Period Badge */}
                    <div className="flex items-center gap-2 self-start px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs sm:text-sm font-mono font-medium text-slate-700 dark:text-white/80 shadow-sm whitespace-nowrap">
                      <Calendar size={14} className="text-indigo-500" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Overview description */}
                  <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed py-5 font-normal">
                    {exp.description}
                  </p>

                  {/* Bullet Points */}
                  <div className="mb-6 space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-white/40 mb-3">
                      Key Responsibilities &amp; Impact
                    </h4>
                    <ul className="grid grid-cols-1 gap-2.5">
                      {exp.points.map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 mt-2 flex-shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies Tag Pills */}
                  <div className="pt-4 border-t border-slate-200/70 dark:border-white/10">
                    <div className="flex items-center gap-2 mb-3">
                      <Terminal size={14} className="text-indigo-500" />
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-white/40">
                        Tech Stack &amp; Tools Used
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-300 rounded-lg font-medium hover:border-indigo-400 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PROJECTS SECTION (ENHANCED UI)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 bg-slate-100/60 dark:bg-[#080810] transition-colors duration-300 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionWrapper>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <ChartCandlestick size={13} className="text-indigo-500" />
              Portfolio
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mt-3">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-slate-600 dark:text-white/50 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Showcasing flagship production applications — real-time 3D configurators, enterprise event-driven
              architectures, and custom AI tools.
            </p>
          </div>
        </SectionWrapper>

        {/* 2x2 Grid or Staggered Showcase */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project, idx) => (
            <SectionWrapper key={project.id} className="flex">
              <div className="glass rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between group relative w-full">
                {/* Main Card Content */}
                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/15 group-hover:scale-105 transition-transform flex-shrink-0`}
                        >
                          {project.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20 font-medium">
                              {project.category}
                            </span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {project.title}
                          </h3>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-slate-400 dark:text-white/30 hidden sm:block">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="text-slate-600 dark:text-white/60 text-sm leading-relaxed mb-6">
                      {project.longDescription}
                    </p>

                    {/* Highlights Grid */}
                    <div className="mb-6">
                      <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-white/40 mb-3">
                        Key Capabilities &amp; Features
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {project.highlights.map((h) => (
                          <div
                            key={h}
                            className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 size={14} className="text-indigo-500 flex-shrink-0" />
                            <span className="font-medium truncate">{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack Pills at Bottom */}
                  <div className="pt-5 border-t border-slate-200/60 dark:border-white/5">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/80 rounded-lg font-medium group-hover:border-indigo-500/30 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SKILLS SECTION (MODERN INTERACTIVE TECH MATRIX)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const categoryIcons: Record<string, React.ReactNode> = {
  Frontend: <Code2 size={20} />,
  Backend: <Cpu size={20} />,
  Database: <Database size={20} />,
  Architecture: <Layers size={20} />,
  '3D & AI': <Box size={20} />,
  'Cloud & Tools': <CloudCog size={20} />
};

const categoryDescriptions: Record<string, string> = {
  Frontend: 'Modern web & mobile UIs, reactive state management and design systems.',
  Backend: 'High-throughput microservices, RESTful API design and server architecture.',
  Database: 'Relational schemas, ORM queries, indexing and data modeling.',
  Architecture: 'Asynchronous event queues, scalable messaging and security rules.',
  '3D & AI': 'Photorealistic WebGL rendering, custom GPT assistants and LLM pipelines.',
  'Cloud & Tools': 'Cloud storage buckets, CI/CD automation and geospatial APIs.'
};

const categoryAccents: Record<string, { gradient: string; border: string; glow: string; text: string }> = {
  Frontend: {
    gradient: 'from-cyan-500 to-blue-600',
    border: 'hover:border-cyan-500/40',
    glow: 'bg-cyan-500/10',
    text: 'text-cyan-500 dark:text-cyan-400'
  },
  Backend: {
    gradient: 'from-indigo-500 to-purple-600',
    border: 'hover:border-indigo-500/40',
    glow: 'bg-indigo-500/10',
    text: 'text-indigo-500 dark:text-indigo-400'
  },
  Database: {
    gradient: 'from-emerald-500 to-teal-600',
    border: 'hover:border-emerald-500/40',
    glow: 'bg-emerald-500/10',
    text: 'text-emerald-500 dark:text-emerald-400'
  },
  Architecture: {
    gradient: 'from-orange-500 to-amber-600',
    border: 'hover:border-orange-500/40',
    glow: 'bg-orange-500/10',
    text: 'text-orange-500 dark:text-orange-400'
  },
  '3D & AI': {
    gradient: 'from-pink-500 to-rose-600',
    border: 'hover:border-pink-500/40',
    glow: 'bg-pink-500/10',
    text: 'text-pink-500 dark:text-pink-400'
  },
  'Cloud & Tools': {
    gradient: 'from-violet-500 to-fuchsia-600',
    border: 'hover:border-violet-500/40',
    glow: 'bg-violet-500/10',
    text: 'text-violet-500 dark:text-violet-400'
  }
};

function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', ...Object.keys(SKILLS)];

  const displayedSkills =
    selectedCategory === 'All'
      ? Object.entries(SKILLS)
      : Object.entries(SKILLS).filter(([cat]) => cat === selectedCategory);

  return (
    <section
      id="skills"
      className="py-24 bg-slate-100/60 dark:bg-[#080810] transition-colors duration-300 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionWrapper>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <Award size={13} className="text-indigo-500" />
              Technical Competencies
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mt-3">
              Skills &amp; <span className="gradient-text">Technologies</span>
            </h2>
            <p className="text-slate-600 dark:text-white/60 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Curated ecosystem of frameworks, backend architectures, databases, and engineering tools leveraged across
              enterprise production systems.
            </p>
          </div>
        </SectionWrapper>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {displayedSkills.map(([category, skills]) => {
            const accent = categoryAccents[category] || {
              gradient: 'from-indigo-500 to-purple-600',
              border: 'hover:border-indigo-500/40',
              glow: 'bg-indigo-500/10',
              text: 'text-indigo-500 dark:text-indigo-400'
            };

            return (
              <SectionWrapper key={category} className="flex">
                <div
                  className={`glass rounded-3xl p-7 w-full flex flex-col justify-between border border-slate-200/80 dark:border-white/10 ${accent.border} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative overflow-hidden group`}
                >
                  {/* Top glowing stripe */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${accent.gradient} opacity-80`} />

                  <div>
                    {/* Header with icon & badge */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${accent.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
                        >
                          {categoryIcons[category]}
                        </div>
                        <div>
                          <h3 className="text-slate-900 dark:text-white font-bold text-lg sm:text-xl">{category}</h3>
                          <span className="text-[11px] font-mono text-slate-500 dark:text-white/40">
                            {skills.length} core tools
                          </span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full ${accent.glow} ${accent.text} border border-current font-semibold`}
                      >
                        Production
                      </span>
                    </div>

                    <p className="text-slate-500 dark:text-white/50 text-xs leading-relaxed mb-6">
                      {categoryDescriptions[category]}
                    </p>

                    {/* Interactive Badge Pills Matrix (Replaces bar percentage) */}
                    <div className="flex flex-wrap gap-2.5">
                      {skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100/90 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 hover:border-indigo-500/40 hover:bg-white dark:hover:bg-white/10 transition-all text-xs font-medium text-slate-700 dark:text-slate-200 group/pill"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${accent.gradient}`} />
                          <span>{skill.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Footer Accent */}
                  <div className="pt-5 mt-6 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between text-[11px] text-slate-400 dark:text-white/40 font-mono">
                    <span>Clean Code &amp; Best Practices</span>
                  </div>
                </div>
              </SectionWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONTACT SECTION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ContactSection({ onOpenEmail }: { onOpenEmail: () => void }) {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PERSONAL_DETAILS.email
  )}&su=${encodeURIComponent('Discussion: Full Stack Developer Role / Inquiry')}`;

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50 dark:bg-[#0a0a0f] transition-colors duration-300 relative overflow-hidden"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionWrapper>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Direct Contacts
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
              Let&apos;s <span className="gradient-text">Connect</span>
            </h2>
            <p className="text-slate-600 dark:text-white/60 mt-4 max-w-xl mx-auto text-base sm:text-lg">
              Have an open role, an exciting project, or want to discuss full-stack engineering? Reach out directly —
              I&apos;m always glad to talk!
            </p>
          </div>
        </SectionWrapper>

        {/* Top Profile Quick-Banner */}
        <SectionWrapper>
          <div className="glass rounded-2xl p-6 sm:p-8 mb-10 border border-slate-200 dark:border-white/10 hover:border-indigo-500/30 transition-all shadow-md dark:shadow-xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <div className="relative w-20 h-20 rounded-full p-[2px] bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex-shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden relative bg-slate-100 dark:bg-[#0a0a0f]">
                    <Image src="/home-without-bg.png" alt={PERSONAL_DETAILS.name} fill className="object-cover" />
                  </div>
                  <span
                    className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-2 border-white dark:border-[#0a0a0f] rounded-full"
                    title="Online & Available"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-1">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{PERSONAL_DETAILS.name}</h3>
                    <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-green-500/10 border border-green-500/30 text-green-600 dark:text-green-400">
                      Open to work
                    </span>
                  </div>
                  <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm mb-2">
                    {PERSONAL_DETAILS.role}
                  </p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-600 dark:text-white/50">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-indigo-500 dark:text-indigo-400" /> {PERSONAL_DETAILS.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} className="text-purple-500 dark:text-purple-400" /> IST (UTC +5:30)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Globe size={13} className="text-pink-500 dark:text-pink-400" /> Remote / Hybrid / On-site
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 w-full md:w-auto">
                <button
                  type="button"
                  onClick={onOpenEmail}
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-indigo-500/25 transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  <Send size={15} /> Send Email
                </button>
                <a
                  href={PERSONAL_DETAILS.resume}
                  download
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium text-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <Download size={15} /> Resume (PDF)
                </a>
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* 4 Interactive Contact Detail Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Email Card */}
          <SectionWrapper>
            <div className="glass rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between hover:border-indigo-500/40 transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all shadow-md">
                    <Mail size={22} />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                    Primary
                  </span>
                </div>
                <h4 className="text-slate-900 dark:text-white font-semibold text-lg mb-1">Email Address</h4>
                <p className="text-slate-500 dark:text-white/50 text-xs mb-3">
                  Best for job discussions, contracts, and detailed inquiries.
                </p>
                <div
                  onClick={() => handleCopy(PERSONAL_DETAILS.email, 'email')}
                  className="p-3 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 font-mono text-sm text-slate-800 dark:text-white/90 break-all select-all mb-4 cursor-pointer hover:border-indigo-500/50 transition-colors flex items-center justify-between gap-2"
                  title="Click to copy email address"
                >
                  <span>{PERSONAL_DETAILS.email}</span>
                  <span className="text-[11px] font-sans text-indigo-500 dark:text-indigo-400 flex items-center gap-1 flex-shrink-0">
                    {copiedItem === 'email' ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
                    {copiedItem === 'email' ? 'Copied' : 'Click to copy'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-white/5">
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-medium hover:shadow-md transition-all whitespace-nowrap"
                  title="Open directly in Gmail"
                >
                  <Send size={13} /> Open in Gmail <ExternalLink size={11} className="opacity-70" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_DETAILS.email, 'email')}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-all"
                  title="Copy email address"
                >
                  {copiedItem === 'email' ? (
                    <>
                      <Check size={13} className="text-green-500 dark:text-green-400" />
                      <span className="text-green-600 dark:text-green-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </SectionWrapper>

          {/* Phone & WhatsApp Card */}
          <SectionWrapper>
            <div className="glass rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-md">
                    <Phone size={22} />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400/80 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                    Phone / WhatsApp
                  </span>
                </div>
                <h4 className="text-slate-900 dark:text-white font-semibold text-lg mb-1">Phone &amp; WhatsApp</h4>
                <p className="text-slate-500 dark:text-white/50 text-xs mb-3">
                  Available for urgent discussions and quick verbal chats.
                </p>
                <div
                  onClick={() => handleCopy(PERSONAL_DETAILS.phone, 'phone')}
                  className="p-3 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 font-mono text-sm text-slate-800 dark:text-white/90 break-all select-all mb-4 cursor-pointer hover:border-emerald-500/50 transition-colors flex items-center justify-between gap-2"
                  title="Click to copy phone number"
                >
                  <span>{PERSONAL_DETAILS.phone}</span>
                  <span className="text-[11px] font-sans text-emerald-600 dark:text-emerald-400 flex items-center gap-1 flex-shrink-0">
                    {copiedItem === 'phone' ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
                    {copiedItem === 'phone' ? 'Copied' : 'Click to copy'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-white/5">
                <a
                  href={`tel:${PERSONAL_DETAILS.phone.replace(/\s+/g, '')}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium transition-all"
                >
                  <Phone size={13} /> Call Directly
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_DETAILS.phone, 'phone')}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-all"
                  title="Copy phone number"
                >
                  {copiedItem === 'phone' ? (
                    <>
                      <Check size={13} className="text-green-500 dark:text-green-400" />
                      <span className="text-green-600 dark:text-green-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </SectionWrapper>

          {/* LinkedIn Card */}
          <SectionWrapper>
            <div className="glass rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between hover:border-blue-500/40 transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-md">
                    <Linkedin size={22} />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
                    Network
                  </span>
                </div>
                <h4 className="text-slate-900 dark:text-white font-semibold text-lg mb-1">LinkedIn Profile</h4>
                <p className="text-slate-500 dark:text-white/50 text-xs mb-3">
                  Connect for career opportunities, recommendations, and updates.
                </p>
                <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 font-mono text-sm text-slate-800 dark:text-white/90 break-all select-all mb-4">
                  linkedin.com/in/harini-thangavel
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 dark:border-white/5">
                <a
                  href={PERSONAL_DETAILS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-blue-700 dark:text-blue-300 text-xs font-medium transition-all"
                >
                  Connect on LinkedIn <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </SectionWrapper>

          {/* GitHub Card */}
          <SectionWrapper>
            <div className="glass rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between hover:border-purple-500/40 transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-md">
                    <Github size={22} />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/20">
                    Source Code
                  </span>
                </div>
                <h4 className="text-slate-900 dark:text-white font-semibold text-lg mb-1">GitHub Profile</h4>
                <p className="text-slate-500 dark:text-white/50 text-xs mb-3">
                  Explore repositories, 3D prototypes, backend services, and code.
                </p>
                <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 font-mono text-sm text-slate-800 dark:text-white/90 break-all select-all mb-4">
                  github.com/Harini-07-26/
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 dark:border-white/5">
                <a
                  href={PERSONAL_DETAILS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 text-purple-700 dark:text-purple-300 text-xs font-medium transition-all"
                >
                  Visit GitHub Profile <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </SectionWrapper>
        </div>

        {/* Additional Info Cards Bar */}
        <SectionWrapper>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="glass rounded-xl p-5 border border-slate-200 dark:border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-slate-500 dark:text-white/40 text-[11px] uppercase tracking-wider">Location</p>
                <p className="text-slate-800 dark:text-white font-medium text-sm">Chennai, TN, India</p>
              </div>
            </div>

            <div className="glass rounded-xl p-5 border border-slate-200 dark:border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 flex-shrink-0">
                <Clock size={18} />
              </div>
              <div>
                <p className="text-slate-500 dark:text-white/40 text-[11px] uppercase tracking-wider">Timezone</p>
                <p className="text-slate-800 dark:text-white font-medium text-sm">IST (UTC +5:30)</p>
              </div>
            </div>

            <div className="glass rounded-xl p-5 border border-slate-200 dark:border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-600 dark:text-green-400 flex-shrink-0">
                <Sparkles size={18} />
              </div>
              <div>
                <p className="text-slate-500 dark:text-white/40 text-[11px] uppercase tracking-wider">Availability</p>
                <p className="text-slate-800 dark:text-white font-medium text-sm">Immediate / Flexible</p>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FOOTER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Footer({ onOpenEmail }: { onOpenEmail: () => void }) {
  return (
    <footer className="border-t border-slate-200 dark:border-white/5 bg-slate-100/80 dark:bg-[#080810] py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 dark:text-white/30 text-sm">
          Built with ❤️, all rights reserved for Harini Thangavel.
        </p>
        <div className="flex gap-4">
          <a
            href={PERSONAL_DETAILS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 dark:text-white/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            title="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={PERSONAL_DETAILS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 dark:text-white/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            title="GitHub"
          >
            <Github size={16} />
          </a>
          <button
            type="button"
            onClick={onOpenEmail}
            className="text-slate-500 dark:text-white/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
            title="Send Email"
          >
            <Mail size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN PAGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function Home() {
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  return (
    <main className="bg-slate-50 dark:bg-[#0a0a0f] text-slate-900 dark:text-white transition-colors duration-300">
      <HeroSection onOpenEmail={() => setEmailModalOpen(true)} />
      <SkillsTicker />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection onOpenEmail={() => setEmailModalOpen(true)} />
      <Footer onOpenEmail={() => setEmailModalOpen(true)} />
      <EmailModal isOpen={emailModalOpen} onClose={() => setEmailModalOpen(false)} />
    </main>
  );
}
