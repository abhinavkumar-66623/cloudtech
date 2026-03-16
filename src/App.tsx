/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Cloud, 
  Code2, 
  Database, 
  Cpu, 
  CheckCircle2, 
  Globe2, 
  Users, 
  Clock, 
  ShieldCheck,
  ArrowRight,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Approach', href: '#approach' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-zinc-200 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 flex items-center justify-center rounded-sm">
            <Cloud className="text-white w-5 h-5" />
          </div>
          <span className={`font-bold text-xl tracking-tight ${isScrolled ? 'text-zinc-900' : 'text-zinc-900'}`}>
            Cloud Tech <span className="font-light">International</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-zinc-600 hover:text-blue-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-blue-600 text-white px-5 py-2 text-sm font-medium hover:bg-blue-700 transition-colors rounded-sm">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-zinc-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-zinc-200 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-zinc-900"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-blue-600 text-white px-5 py-3 text-sm font-medium rounded-sm w-full">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-zinc-50">
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck className="w-3 h-3" />
              99.5% SLA Guaranteed
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 leading-[1.1] mb-6 tracking-tight">
              Engineering the <span className="text-blue-600">Future</span> of Enterprise.
            </h1>
            <p className="text-xl text-zinc-600 mb-8 max-w-xl leading-relaxed">
              Cloud Tech International delivers high-performance Software Development, Cloud, Data, and AI solutions for global enterprises.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 text-white px-8 py-4 text-base font-medium hover:bg-blue-700 transition-all flex items-center gap-2 rounded-sm group">
                Explore Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white border border-zinc-200 text-zinc-900 px-8 py-4 text-base font-medium hover:bg-zinc-50 transition-all rounded-sm">
                Our Legacy
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-blue-600/5 rounded-2xl border border-blue-100 p-8 flex items-center justify-center relative overflow-hidden">
              <div className="grid grid-cols-2 gap-4 w-full h-full">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-zinc-100 flex flex-col justify-between">
                  <Code2 className="text-blue-600 w-8 h-8" />
                  <span className="text-sm font-bold text-zinc-900">Software Dev</span>
                </div>
                <div className="bg-blue-600 p-6 rounded-lg shadow-lg flex flex-col justify-between text-white">
                  <Cloud className="w-8 h-8" />
                  <span className="text-sm font-bold">Cloud & DevOps</span>
                </div>
                <div className="bg-zinc-900 p-6 rounded-lg shadow-lg flex flex-col justify-between text-white">
                  <Database className="w-8 h-8" />
                  <span className="text-sm font-bold">Data Engineering</span>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-zinc-100 flex flex-col justify-between">
                  <Cpu className="text-blue-600 w-8 h-8" />
                  <span className="text-sm font-bold">Artificial Intelligence</span>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-400/20 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-600/10 blur-3xl rounded-full"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Years of Legacy', value: '5+', icon: Clock },
    { label: 'Happy Customers', value: '100+', icon: Users },
    { label: 'Global Presence', value: '6 Countries', icon: Globe2 },
    { label: 'Service SLA', value: '99.5%', icon: ShieldCheck },
  ];

  return (
    <section className="py-12 bg-white border-y border-zinc-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <stat.icon className="w-6 h-6 text-blue-600 mb-3" />
              <span className="text-3xl font-bold text-zinc-900 mb-1">{stat.value}</span>
              <span className="text-sm text-zinc-500 font-medium uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Software Development",
      description: "Custom enterprise applications built with scalability and security at the core. We leverage modern frameworks to deliver robust solutions.",
      icon: Code2,
      tags: ["Web & Mobile", "Microservices", "Legacy Modernization"]
    },
    {
      title: "Cloud & DevOps",
      description: "Accelerate your cloud journey with our expert DevOps practices. We specialize in AWS, Azure, and GCP infrastructure automation.",
      icon: Cloud,
      tags: ["CI/CD", "Infrastructure as Code", "Cloud Migration"]
    },
    {
      title: "Data Engineering",
      description: "Transform raw data into actionable insights. We build high-performance data pipelines and warehousing solutions.",
      icon: Database,
      tags: ["Big Data", "ETL Pipelines", "Data Warehousing"]
    },
    {
      title: "Artificial Intelligence",
      description: "Harness the power of GenAI and Machine Learning to drive innovation. We implement custom AI models tailored to your business needs.",
      icon: Cpu,
      tags: ["Machine Learning", "NLP", "Computer Vision"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight">Enterprise Solutions for a <br />Digital-First World</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 hover:bg-zinc-50 transition-colors group">
              <service.icon className="w-10 h-10 text-blue-600 mb-6" />
              <h4 className="text-xl font-bold text-zinc-900 mb-4">{service.title}</h4>
              <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {service.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold bg-zinc-100 text-zinc-500 px-2 py-1 rounded-sm uppercase">
                    {tag}
                  </span>
                ))}
              </div>
              <button className="text-blue-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn More <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Approach = () => {
  const steps = [
    { title: "Assess", desc: "We deep-dive into your current infrastructure and business goals.", icon: "01" },
    { title: "Recommend", desc: "Our experts architect the most efficient path forward.", icon: "02" },
    { title: "Implement", desc: "Agile execution with a focus on quality and speed.", icon: "03" },
    { title: "Maintain", desc: "Continuous monitoring and optimization with 99.5% SLA.", icon: "04" },
  ];

  return (
    <section id="approach" className="py-24 bg-zinc-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-sm font-bold text-blue-400 uppercase tracking-[0.2em] mb-4">Our Methodology</h2>
            <h3 className="text-4xl font-bold mb-8 tracking-tight">The Cloud Tech <br />Standard</h3>
            <p className="text-zinc-400 leading-relaxed mb-8">
              We don't just build software; we engineer sustainable business outcomes through a rigorous, four-stage approach.
            </p>
            <div className="p-6 border border-zinc-800 bg-zinc-800/50 rounded-sm">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="text-blue-400 w-6 h-6" />
                <span className="font-bold">99.5% SLA Commitment</span>
              </div>
              <p className="text-sm text-zinc-500">
                Our maintenance phase ensures your systems are always operational, backed by industry-leading service level agreements.
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative p-8 border border-zinc-800 hover:border-blue-500/50 transition-colors">
                <span className="absolute top-4 right-4 text-4xl font-black text-zinc-800 select-none">{step.icon}</span>
                <h4 className="text-2xl font-bold mb-4 relative z-10">{step.title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed relative z-10">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const GlobalPresence = () => {
  const countries = ["USA", "Singapore", "France", "UK", "Italy", "India"];
  
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">Global Reach</h2>
          <h3 className="text-4xl font-bold text-zinc-900 mb-6">Serving Enterprises Across 6 Countries</h3>
          <p className="text-zinc-600 max-w-2xl mx-auto">
            Our legacy of excellence spans continents, providing localized expertise with global delivery capabilities.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {countries.map((country) => (
            <div key={country} className="flex items-center gap-3 px-6 py-4 border border-zinc-100 rounded-sm hover:shadow-md transition-shadow">
              <Globe2 className="w-5 h-5 text-blue-600" />
              <span className="font-bold text-zinc-800">{country}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="contact" className="py-24 bg-blue-600 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-700 -skew-x-12 translate-x-1/4"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
            Ready to modernize your enterprise?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Let's discuss how our Software, Cloud, and AI expertise can drive your business forward.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-blue-600 px-8 py-4 text-lg font-bold hover:bg-zinc-100 transition-all rounded-sm">
              Schedule a Consultation
            </button>
            <button className="bg-transparent border border-white text-white px-8 py-4 text-lg font-bold hover:bg-white/10 transition-all rounded-sm">
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white py-20 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 flex items-center justify-center rounded-sm">
                <Cloud className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight">
                Cloud Tech <span className="font-light">International</span>
              </span>
            </div>
            <p className="text-zinc-500 max-w-sm leading-relaxed">
              Engineering enterprise-grade solutions for the world's most ambitious companies. 5+ years of legacy, 100+ happy customers.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-400">Services</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Software Development</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Cloud & DevOps</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Data Engineering</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Artificial Intelligence</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-400">Company</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Our Approach</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Global Presence</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600 font-medium uppercase tracking-widest">
          <p>© 2026 Cloud Tech International. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">SLA Agreement</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Approach />
        <GlobalPresence />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
