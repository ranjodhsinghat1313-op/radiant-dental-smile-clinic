/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  ArrowRight, 
  Menu, 
  X, 
  Star, 
  ChevronDown, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Twitter,
  MapPin,
  Mail,
  Shield,
  Stethoscope,
  Smile
} from 'lucide-react';

// --- Types ---
interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  image: string;
  bio: string;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

// --- Data ---
const services: Service[] = [
  {
    id: 1,
    title: "Aesthetic Dentistry",
    description: "Transform your smile with porcelain veneers, professional whitening, and personalized cosmetic contouring.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Orthodontics",
    description: "Align your teeth perfectly with modern clear aligners or traditional braces for a healthier, straighter smile.",
    image: "https://images.openai.com/static-rsc-4/BV-FbV9eJCEu8wG7xUhPs19VgqeNBYZYHo1TJ9TzIRWe-JU7xOXc_BNIuB8s346E6NtQSrIx2GCKxP0JPfv5RIYG-bbMn8txK6sfSN6Np4fHD3mz3EpYK3qCgK4QvwvgkDXXPuNwCnITXXFhfMM81lpjQuaBf6PFfWS4Dwx5exA5KftK96TxqHOXTu7MR65a?purpose=fullsize"
  },
  {
    id: 3,
    title: "Implantology",
    description: "Restore missing teeth with durable, natural-looking implants that function just like your real teeth.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Surgical Dentistry",
    description: "Expert oral surgeries performed in a gentle, pain-free environment with the latest surgical technology.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
  }
];

const testimonials: Testimonial[] = [
  { id: 1, name: "Sarah Johnson", role: "Patient", text: "The most comfortable dental experience I've ever had. Dr. Miller and his team are truly professional and caring.", rating: 5 },
  { id: 2, name: "Michael Chen", role: "Patient", text: "I'm amazed by the results of my Invisalign treatment. The clinic is high-tech and the atmosphere is very relaxing.", rating: 5 },
  { id: 3, name: "Elena Rodriguez", role: "Patient", text: "Exceptional care! They explained everything clearly and made sure I was comfortable throughout my procedure.", rating: 5 }
];

const doctors: Doctor[] = [
  { 
    id: 1, 
    name: "Dr. Adrian Miller", 
    specialty: "Cosmetic Surgeon", 
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800", 
    bio: "With over 15 years of experience in high-end aesthetic procedures and smile design." 
  },
  { 
    id: 2, 
    name: "Dr. Sarah Watts", 
    specialty: "Orthodontist", 
    image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=800", 
    bio: "Specializing in the latest clear aligner technology and early preventative orthodontics." 
  },
  { 
    id: 3, 
    name: "Dr. Michael Chen", 
    specialty: "Implantologist", 
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800", 
    bio: "Expert in computer-guided implant placement and complex bone augmentation." 
  }
];

const faqs: FAQ[] = [
  { id: 1, question: "Is the treatment painful?", answer: "We use advanced numbing techniques and sedation options to ensure your visit is as comfortable and pain-free as possible." },
  { id: 2, question: "Do you accept emergencies?", answer: "Yes, we prioritize dental emergencies and aim to see you on the same day whenever possible." },
  { id: 3, question: "How often should I visit?", answer: "For most patients, we recommend a check-up and professional cleaning every six months to maintain optimal oral health." }
];

// --- Components ---

const ServiceCard = ({ 
  service, 
  isHovered, 
  onHover 
}: { 
  service: Service;
  isHovered: boolean;
  onHover: () => void;
  key?: React.Key;
}) => {
  return (
    <motion.div 
      className="relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer group shadow-lg"
      onMouseEnter={onHover}
      layout
      transition={{ 
        layout: {
          type: "spring",
          stiffness: 200,
          damping: 30,
          mass: 0.8
        },
        opacity: { duration: 0.3 }
      }}
      style={{ width: isHovered ? '42%' : '18%' }}
    >
      <motion.img 
        src={service.image} 
        alt={service.title} 
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: isHovered ? 1.1 : 1 }}
        transition={{ duration: 0.8 }}
        onError={(e) => {
          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(service.title)}&background=8FB6E8&color=fff&size=512`;
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/30 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-80'}`} />
      
      <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
        <motion.div layout="position">
          <h3 className={`font-bold transition-all duration-300 ${isHovered ? 'text-3xl mb-4' : 'text-xl mb-0'}`}>
            {service.title}
          </h3>
          
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-brand-sky/90 mb-8 max-w-sm text-lg leading-relaxed">{service.description}</p>
                <button className="flex items-center space-x-3 text-brand-orange-soft font-bold text-lg hover:text-brand-orange transition-colors group/btn">
                  <span>Explore Service</span>
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover/btn:bg-brand-orange group-hover/btn:text-white transition-all">
                    <ArrowRight size={20} />
                  </div>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

const MobileServiceCard = ({ 
  service 
}: { 
  service: Service;
  key?: React.Key;
}) => {
  const [isInView, setIsInView] = useState(false);
  
  return (
    <motion.div 
      onViewportEnter={() => setIsInView(true)}
      onViewportLeave={() => setIsInView(false)}
      viewport={{ amount: 0.7 }}
      className="relative shrink-0 w-[80vw] h-[400px] rounded-[2.5rem] overflow-hidden snap-center shadow-xl"
      animate={{ 
        width: isInView ? '85vw' : '80vw',
        scale: isInView ? 1 : 0.95
      }}
      transition={{ type: "spring", stiffness: 150, damping: 20 }}
    >
      <img 
        src={service.image} 
        alt={service.title} 
        className="absolute inset-0 w-full h-full object-cover" 
        onError={(e) => {
          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(service.title)}&background=8FB6E8&color=fff&size=512`;
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/20 to-transparent transition-opacity duration-500 ${isInView ? 'opacity-100' : 'opacity-80'}`} />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
        <motion.h3 
          className="font-bold text-2xl mb-2"
          animate={{ y: isInView ? 0 : 20 }}
        >
          {service.title}
        </motion.h3>
        
        <AnimatePresence>
          {isInView && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-brand-sky/90 text-sm mb-6 leading-relaxed line-clamp-3">
                {service.description}
              </p>
              <button className="flex items-center space-x-2 text-brand-orange-soft font-bold">
                <span>See Details</span>
                <ArrowRight size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const MobileDoctorCard = ({ 
  doctor 
}: { 
  doctor: Doctor;
  key?: React.Key;
}) => {
  const [isInView, setIsInView] = useState(false);
  
  return (
    <motion.div 
      onViewportEnter={() => setIsInView(true)}
      onViewportLeave={() => setIsInView(false)}
      viewport={{ amount: 0.7 }}
      className="relative shrink-0 w-[80vw] h-[450px] rounded-[2.5rem] overflow-hidden snap-center shadow-xl bg-brand-sky/10"
      animate={{ 
        width: isInView ? '85vw' : '80vw',
        scale: isInView ? 1 : 0.95
      }}
      transition={{ type: "spring", stiffness: 150, damping: 20 }}
    >
      <img 
        src={doctor.image} 
        alt={doctor.name} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700" 
        style={{ scale: isInView ? 1.05 : 1 }}
        onError={(e) => {
          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=8FB6E8&color=fff&size=512`;
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-t from-brand-deep/95 via-brand-deep/30 to-transparent transition-opacity duration-500 ${isInView ? 'opacity-100' : 'opacity-80'}`} />
      
      <div className="absolute top-6 right-6 z-10">
        <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center space-x-2 shadow-lg">
          <Star className="text-brand-orange fill-brand-orange" size={16} />
          <span className="font-bold text-brand-dark">4.9</span>
        </div>
      </div>

      <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
        <motion.div
           animate={{ y: isInView ? 0 : 20 }}
           transition={{ duration: 0.5 }}
        >
          <p className="text-brand-orange font-bold text-sm uppercase tracking-wider mb-1">{doctor.specialty}</p>
          <h3 className="font-bold text-3xl mb-3">
            {doctor.name}
          </h3>
        </motion.div>
        
        <AnimatePresence>
          {isInView && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-brand-sky/90 text-sm mb-6 leading-relaxed">
                {doctor.bio}
              </p>
              <div className="flex space-x-4">
                <button className="bg-white text-brand-deep px-6 py-2.5 rounded-full font-bold text-sm shadow-lg">
                  Book Session
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const FAQItem = ({ 
  faq 
}: { 
  faq: FAQ;
  key?: React.Key;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-brand-sky/30 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-brand-medium transition-colors"
      >
        <span className="text-lg font-medium">{faq.question}</span>
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-brand-muted leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [hoveredServiceId, setHoveredServiceId] = useState<number | null>(1);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* 2) MAIN NAVBAR */}
      <header className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4 md:px-8">
        <motion.nav 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`w-full max-w-7xl flex items-center justify-between px-4 md:px-6 py-3 md:py-4 rounded-2xl md:rounded-3xl transition-all duration-300 ${
            isScrolled || isMobileMenuOpen ? 'bg-white shadow-lg py-3' : 'bg-white/95 backdrop-blur-sm shadow-sm'
          }`}
        >
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-brand-deep rounded-lg flex items-center justify-center shrink-0">
              <Smile className="text-white" size={18} />
            </div>
            <span className="text-lg md:text-xl font-bold tracking-tight whitespace-nowrap">Radiant Smile</span>
          </div>

          <div className="hidden lg:flex items-center space-x-8 text-brand-dark/80 font-medium">
            <a href="#home" className="hover:text-brand-deep transition-colors">Home</a>
            <a href="#services" className="hover:text-brand-deep transition-colors">Services</a>
            <a href="#about" className="hover:text-brand-deep transition-colors">About</a>
            <a href="#doctors" className="hover:text-brand-deep transition-colors">Doctors</a>
            <a href="#faq" className="hover:text-brand-deep transition-colors">FAQ</a>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <button 
              aria-label="Call us"
              className="hidden md:flex items-center justify-center p-2.5 rounded-full bg-brand-dark text-white hover:bg-brand-deep transition-colors"
            >
              <Phone size={18} />
            </button>
            <button className="hidden sm:block bg-brand-orange hover:bg-brand-orange-soft text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full text-sm md:text-base font-semibold transition-all">
              Book Now
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 text-brand-dark hover:bg-brand-sky/20 rounded-xl transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-4 right-4 mt-2 bg-white rounded-2xl shadow-2xl overflow-hidden lg:hidden border border-brand-sky/20"
            >
              <div className="flex flex-col p-6 space-y-4">
                {['Home', 'Services', 'About', 'Doctors', 'FAQ'].map((item) => (
                  <a 
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-semibold text-brand-dark/80 hover:text-brand-deep py-2 border-b border-brand-sky/10 last:border-0"
                  >
                    {item}
                  </a>
                ))}
                <button className="bg-brand-deep text-white w-full py-4 rounded-xl font-bold flex items-center justify-center space-x-2">
                  <Phone size={18} />
                  <span>Call Us Now</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3) HERO SECTION */}
      <section id="home" className="relative h-screen min-h-[850px] flex items-center overflow-hidden">
        {/* Background Overlay & Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=2400" 
            alt="Perfect Radiant Smile" 
            className="w-full h-full object-cover object-center scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=2400";
            }}
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="container mx-auto px-6 relative z-10 pt-20">
          <div className="max-w-7xl">
            {/* Glowing Teeth Label */}
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.2, type: 'spring', stiffness: 200, damping: 20 }}
              className="absolute hidden lg:block animate-float"
              style={{ top: '48%', left: '56%' }}
            >
              <div className="relative">
                <div className="bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center border border-white/50">
                  <span className="text-sm font-bold text-brand-dark tracking-tight">glowing teeth</span>
                </div>
                <div className="absolute top-1/2 -left-4 w-5 h-5 bg-white/30 rounded-full blur-md transform -translate-y-1/2 animate-pulse" />
                <div className="absolute top-1/2 -left-2.5 w-2.5 h-2.5 bg-white rounded-full transform -translate-y-1/2 shadow-glow" />
              </div>
            </motion.div>

            <motion.h1 
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-7xl md:text-[140px] font-extrabold text-white leading-[1.1] md:leading-[0.82] tracking-tighter mb-12 md:mb-24 select-none"
            >
              Presenting <br />
              <span className="text-white drop-shadow-2xl">Radiant Smile</span>
            </motion.h1>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 md:gap-12">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="order-2 lg:order-1 flex justify-center lg:justify-start"
              >
                <button className="group relative flex items-center bg-white text-brand-dark pl-6 pr-1.5 py-1.5 md:pl-8 md:pr-2 md:py-2 rounded-full transition-all hover:bg-brand-orange-soft hover:text-white shadow-2xl">
                  <span className="text-lg md:text-xl font-bold mr-10 md:mr-16 tracking-tight">Book A Call</span>
                  <div className="h-10 w-10 md:h-12 md:w-12 bg-brand-orange rounded-full flex items-center justify-center transition-all group-hover:scale-105 group-hover:rotate-45 shadow-lg shrink-0">
                    <ArrowRight className="text-white" size={20} />
                  </div>
                </button>
              </motion.div>

              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-xs text-brand-sky/90 order-1 lg:order-2 lg:text-right"
              >
                <div className="flex items-start lg:justify-end">
                  <span className="text-4xl font-light mr-4 text-white/20 hidden lg:block select-none">//</span>
                  <p className="text-xl leading-relaxed font-semibold italic drop-shadow-md">
                    Protect Your Smile With Regular Check-Ups To Prevent Dental Problems Early On.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4) SERVICES SECTION */}
      <motion.section 
        id="services" 
        className="py-32 bg-brand-offwhite overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-20"
          >
            <span className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-6xl font-bold text-brand-dark mb-6 tracking-tight px-4 md:px-0">Expert care for every smile</h2>
            <p className="text-brand-muted text-lg md:text-xl max-w-2xl mx-auto px-4 md:px-0">From preventive care to advanced cosmetic procedures, we offer a comprehensive range of dental solutions tailored to your needs.</p>
          </motion.div>

          <motion.div 
            className="hidden lg:flex space-x-6 h-[450px]"
            layout
            transition={{ 
              duration: 0.8, 
              ease: [0.16, 1, 0.3, 1] 
            }}
          >
            {services.map((service) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                isHovered={hoveredServiceId === service.id}
                onHover={() => setHoveredServiceId(service.id)}
              />
            ))}
          </motion.div>

          {/* Mobile Horizontal Scroll */}
          <div className="lg:hidden -mx-6 px-6 flex space-x-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-8">
            {services.map((service) => (
              <MobileServiceCard 
                key={service.id} 
                service={service} 
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5) ABOUT / CLINIC INTRO SECTION */}
      <motion.section 
        id="about" 
        className="py-32 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img 
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                    alt="Modern Dental Office" 
                    className="rounded-3xl shadow-xl hover:scale-[1.02] transition-transform duration-500" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  <img 
                    src="https://images.openai.com/static-rsc-4/KAbPXMCHhTM0jQmtknNdURx6kGh7ZYdV8kx3S_--luTBHVM4W7OQ5ewLum_WfSasL2t_mpp-OoE1NCo9QLZy61n8W6JMFJ-54NtJtGXKHApm-wbmGvpulZJN4NhQH9i6HQ7kBfhQIaqdwSstQfAaownn0ZTgcdh7i-y5mXwXKXbwwJzAyVU14JJKfj4VoanP?purpose=fullsize" 
                    alt="Clinic Corridor" 
                    className="rounded-3xl shadow-xl h-48 w-full object-cover hover:scale-[1.02] transition-transform duration-500" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                </div>
                <div className="pt-12">
                  <img 
                    src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" 
                    alt="High-tech Treatment Room" 
                    className="rounded-3xl shadow-xl h-full object-cover hover:scale-[1.02] transition-transform duration-500" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-brand-orange text-white p-8 rounded-3xl shadow-2xl hidden md:block">
                <p className="text-4xl font-bold">15+</p>
                <p className="font-medium opacity-90">Years of Experience</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 md:space-y-8"
            >
              <div className="flex">
                <span className="bg-brand-sky text-brand-deep px-4 py-2 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider">Premium Clinic</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-brand-dark">Setting new standards in modern dental medicine</h2>
              <p className="text-brand-muted text-base md:text-lg leading-relaxed">
                At Radiant Smile, we combine artistic excellence with clinical precision. Our state-of-the-art facility is designed to offer you the most advanced treatments in a luxurious, anxiety-free environment.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {[
                  { title: "Modern Equipment", desc: "Latest Digital Technology", icon: <Shield className="text-brand-medium" /> },
                  { title: "Experienced Team", desc: "Top-rated professionals", icon: <Stethoscope className="text-brand-medium" /> },
                  { title: "Pain-free", desc: "Gentle treatment methods", icon: <Smile className="text-brand-medium" /> },
                  { title: "Personalized", desc: "Custom treatment plans", icon: <CheckCircle2 className="text-brand-medium" /> }
                ].map((item, idx) => (
                  <div key={idx} className="flex space-x-4 items-center sm:items-start">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-sky rounded-2xl flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark text-sm md:text-base">{item.title}</h4>
                      <p className="text-xs md:text-sm text-brand-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 md:pt-8 flex flex-col sm:flex-row gap-4">
                <button className="bg-brand-deep hover:bg-brand-dark text-white px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold transition-all hover:translate-x-2 flex items-center justify-center space-x-3 group text-sm md:text-base w-full sm:w-auto">
                  <span>Learn more about us</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 6) TREATMENT HIGHLIGHTS */}
      <motion.section 
        className="py-16 md:py-32 bg-brand-sky/10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { title: "Preventive care", desc: "Maintaining your smile's health through regular checkups." },
              { title: "Cosmetic dentistry", desc: "Custom veneers and whitening for a flawless appearance." },
              { title: "Implant solutions", desc: "Permanent, strong replacements for missing teeth." },
              { title: "Family dentistry", desc: "Gentle care for patients of all ages, from kids to seniors." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-sky/20"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-sky/30 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8">
                  <div className="w-5 h-5 md:w-6 md:h-6 bg-brand-medium rounded-full opacity-50" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-brand-dark">{feature.title}</h3>
                <p className="text-sm md:text-base text-brand-muted leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 7) PROCESS SECTION */}
      <motion.section 
        className="py-32 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 md:mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-dark">How it works</h2>
            <p className="text-brand-muted mt-4">Simple steps towards your dream smile</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 relative px-4 md:px-0">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-brand-sky/30 hidden md:block -z-10" />
            {[
              { step: "01", title: "Consultation", desc: "Meet our specialists to discuss your goals." },
              { step: "02", title: "Diagnosis", desc: "Comprehensive scanning and digital imaging." },
              { step: "03", title: "Treatment", desc: "Implementation of your custom plan." },
              { step: "04", title: "Follow-up", desc: "Post-care and specialized maintenance." }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-brand-offwhite p-6 md:p-8 rounded-3xl border border-brand-sky/10 relative group hover:bg-brand-sky/20 transition-colors cursor-default shadow-sm"
              >
                <span className="text-4xl md:text-6xl font-bold text-brand-sky/20 absolute -top-2 -left-2 md:-top-4 md:-left-4 group-hover:text-brand-orange/10 transition-colors">{item.step}</span>
                <h4 className="text-lg md:text-xl font-bold mb-3 mt-4 text-brand-deep">{item.title}</h4>
                <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
      <motion.section 
        id="doctors" 
        className="py-20 md:py-32 bg-brand-offwhite"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16 space-y-4 md:space-y-0"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-dark">Meet our experts</h2>
              <p className="text-brand-muted mt-2 md:mt-4 text-sm md:text-base">Professionalism you can trust</p>
            </div>
            <button className="text-brand-deep font-bold flex items-center space-x-2 border-b-2 border-brand-deep pb-1 hover:text-brand-dark hover:border-brand-dark transition-all group w-fit">
              <span>View all team members</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {doctors.map((doctor, idx) => (
              <motion.div 
                key={doctor.id} 
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden mb-5 md:mb-6 aspect-[4/5] shadow-lg bg-brand-sky/20">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=8FB6E8&color=fff&size=512`;
                    }}
                  />
                  <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-white/90 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-xl md:rounded-2xl flex items-center space-x-2 shadow-lg scale-90 md:scale-100">
                    <Star className="text-brand-orange fill-brand-orange" size={16} />
                    <span className="font-bold text-brand-dark text-sm md:text-base">4.9/5</span>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-brand-dark group-hover:text-brand-deep transition-colors mb-0.5">{doctor.name}</h3>
                <p className="text-brand-orange font-semibold text-sm md:text-base mb-3">{doctor.specialty}</p>
                <p className="text-brand-muted leading-relaxed text-sm md:text-base line-clamp-2 md:line-clamp-none">{doctor.bio}</p>
              </motion.div>
            ))}
          </div>

          {/* Mobile Horizontal Scroll for Doctors */}
          <div className="md:hidden -mx-6 px-6 flex space-x-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-8">
            {doctors.map((doctor) => (
              <MobileDoctorCard 
                key={doctor.id} 
                doctor={doctor} 
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* 9) TESTIMONIALS SECTION */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-16">
            <div className="lg:col-span-1 text-center lg:text-left">
              <span className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4 block">Trust</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-dark mb-8">What our patients say</h2>
              <div className="flex items-center justify-center lg:justify-start space-x-6">
                <div className="flex -space-x-3 md:-space-x-4">
                  {[1,2,3,4].map(idx => (
                    <img 
                      key={idx} 
                      src={`https://i.pravatar.cc/100?u=${idx}`} 
                      alt={`Patient avatar ${idx}`}
                      className="w-10 h-10 md:w-14 md:h-14 rounded-full border-2 md:border-4 border-white object-cover" 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=Patient+${idx}&background=8FB6E8&color=fff`;
                      }}
                    />
                  ))}
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-full border-2 md:border-4 border-white bg-brand-sky flex items-center justify-center text-brand-deep font-bold text-sm">
                    +2k
                  </div>
                </div>
                <div className="text-left">
                  <p className="font-bold text-brand-dark text-sm md:text-base">Happy Patients</p>
                  <p className="text-xs md:text-sm text-brand-muted">Join them today</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-brand-sky/10 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-brand-sky/20 hover:border-brand-medium transition-colors">
                  <div className="flex space-x-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-brand-orange fill-brand-orange" />
                    ))}
                  </div>
                  <p className="text-base md:text-lg leading-relaxed text-brand-dark mb-6 md:mb-8 italic leading-relaxed">"{t.text}"</p>
                  <div>
                    <h4 className="font-bold text-brand-deep text-sm md:text-base">{t.name}</h4>
                    <p className="text-xs md:text-sm text-brand-muted">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10) FAQ SECTION */}
      <section id="faq" className="py-20 md:py-32 bg-brand-offwhite text-center sm:text-left">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-dark mb-4">Frequently asked</h2>
              <p className="text-brand-muted text-sm md:text-base">Got questions? We've got answers.</p>
            </div>
            <div className="bg-white p-6 md:p-16 rounded-[2rem] md:rounded-[3rem] shadow-sm">
              {faqs.map((faq) => (
                <FAQItem key={faq.id} faq={faq} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11) BOOKING CTA SECTION */}
      <section className="py-20 md:py-32 container mx-auto px-4 md:px-6">
        <div className="bg-brand-deep rounded-[2.5rem] md:rounded-[4rem] p-10 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between text-white shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-deep via-brand-deep to-brand-medium opacity-50" />
          <div className="relative z-10 text-center md:text-left max-w-xl mb-10 md:mb-0">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight tracking-tight">Your perfect smile <br className="hidden sm:block" />is one click away</h2>
            <p className="text-brand-sky text-base md:text-xl opacity-90 leading-relaxed max-w-md mx-auto md:mx-0">Book a consultation today and take the first step towards dental health and aesthetic perfection.</p>
          </div>
          <div className="relative z-10 w-full md:w-auto">
            <button className="bg-brand-orange hover:bg-brand-orange-soft text-white px-8 md:px-12 py-4 md:py-6 rounded-full text-lg md:text-2xl font-bold transition-all hover:scale-105 shadow-2xl flex items-center justify-center space-x-3 md:space-x-4 w-full md:w-auto">
              <span>Schedule a Visit</span>
              <ArrowRight size={32} />
            </button>
          </div>
          
          {/* Abstract blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>
      </section>

      {/* 12) FOOTER */}
      <footer className="bg-brand-dark text-white py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center">
                  <Smile size={20} />
                </div>
                <span className="text-2xl font-bold">Radiant Smile</span>
              </div>
              <p className="text-brand-sky/60 leading-relaxed">
                Premium dental care for those who value health and aesthetics. Setting standards since 2008.
              </p>
              <div className="flex space-x-4">
                {[
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Facebook, label: "Facebook" },
                  { Icon: Twitter, label: "Twitter" }
                ].map(({ Icon, label }, i) => (
                  <a 
                    key={i} 
                    href="#" 
                    aria-label={label}
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-8">Navigation</h4>
              <ul className="space-y-4 text-brand-sky/70">
                <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Doctors</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Clinic Intro</a></li>
                <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Booking</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-8">Contact Information</h4>
              <ul className="space-y-6 text-brand-sky/70">
                <li className="flex items-start space-x-4">
                  <MapPin className="text-brand-orange shrink-0" size={20} />
                  <span>123 Dental Street, <br />Luxury District, City 10101</span>
                </li>
                <li className="flex items-center space-x-4">
                  <Phone className="text-brand-orange" size={20} />
                  <span>+1 (234) 567 890</span>
                </li>
                <li className="flex items-center space-x-4">
                  <Mail className="text-brand-orange" size={20} />
                  <span>info@radiantsmile.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-8">Working Hours</h4>
              <ul className="space-y-4 text-brand-sky/70">
                <li className="flex justify-between">
                  <span>Mon - Fri:</span>
                  <span className="text-white font-medium">9:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="text-white font-medium">10:00 AM - 4:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="text-brand-orange-soft font-bold">Emergency Only</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-brand-sky/40 space-y-4 md:space-y-0">
            <p>© 2026 Radiant Smile Dental Clinic. All rights reserved.</p>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Styles for glow effects */}
      <style>{`
        .shadow-glow {
          box-shadow: 0 0 15px 5px rgba(255, 255, 255, 0.8);
        }
      `}</style>
    </div>
  );
}
