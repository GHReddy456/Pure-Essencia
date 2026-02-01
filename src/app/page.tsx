"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import FranchiseForm from "@/components/FranchiseForm";
import CoffeeBeans from "@/components/CoffeeBeans";
import {
  Coffee,
  Cpu,
  Zap,
  ShieldCheck,
  ArrowRight,
  ChevronRight,
  MapPin,
  Star,
  Clock,
  Smartphone,
  AlertCircle,
  Activity,
  Heart,
  Users,
  MoveRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div ref={containerRef} className="relative bg-[#0B0A09] text-[#F5F2ED] font-serif selection:bg-[#C5A059] selection:text-black">
      <CoffeeBeans />

      {/* Dynamic Header Overlay */}
      <div className="fixed top-0 left-0 w-full h-32 bg-gradient-to-b from-black/80 to-transparent z-40 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative min-h-screen py-20 flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80"
            alt="Premium Coffee"
            fill
            className="object-cover opacity-40 grayscale-[0.2]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-black/20" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <Badge className="mb-12 px-6 py-2 rounded-full border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059] font-display text-sm font-semibold tracking-[0.3em] uppercase">
                Where Purity meets Perfection
              </Badge>
            </motion.div>

            <h1 className="text-7xl md:text-[10rem] font-display font-black tracking-tighter leading-[0.8] mb-12 uppercase italic">
              Pure <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#E5D1B0] to-[#C5A059]">
                Essencia
              </span>
            </h1>

            <p className="text-2xl md:text-3xl font-light max-w-3xl mx-auto mb-16 opacity-70 leading-relaxed italic">
              Bridging premium tech with a social mission to empower 10,000+ marginalized families.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#apply"
                className="group flex items-center gap-4 px-12 py-5 bg-[#C5A059] text-black font-display font-bold rounded-full transition-all"
              >
                Start the Journey
                <MoveRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </motion.a>
              <a href="#innovation" className="text-sm font-display font-bold uppercase tracking-widest border-b border-[#C5A059]/30 pb-2 hover:border-[#C5A059] transition-all">
                The Innovation
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <span className="text-[10px] font-display uppercase tracking-[0.4em]">Scroll</span>
          <div className="w-[1px] h-12 bg-white/50" />
        </motion.div>
      </section>

      {/* The Problem Section */}
      <section id="problem" className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="flex items-center gap-4 text-red-400 mb-8">
                <AlertCircle className="w-6 h-6" />
                <span className="font-display font-bold uppercase tracking-widest text-sm">The Reality of Premixes</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-display font-black leading-tight mb-12 uppercase italic">
                The Hidden <br />
                <span className="text-red-400/80">Crash.</span>
              </h2>
              <p className="text-xl md:text-2xl font-light opacity-60 mb-12 leading-relaxed italic">
                Generic hospitality drinks are filled with artificial sugars and chemicals that cause energy spikes followed by debilitating crashes and gut issues.
              </p>

              <div className="space-y-8">
                {[
                  { title: "Artificial Fillers", desc: "Chemical premixes that compromise flavor and health." },
                  { title: "Energy Volatility", desc: "The cycle of spikes and fatigue from poor quality." },
                  { title: "Generic Sourcing", desc: "Low-grade beans processed with heavy additives." }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="flex gap-6 p-8 bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-sm"
                  >
                    <div className="w-12 h-12 rounded-full bg-red-400/10 flex items-center justify-center flex-shrink-0">
                      <Activity className="text-red-400 w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold uppercase tracking-wide mb-2">{item.title}</h4>
                      <p className="text-sm opacity-40">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[4/5] rounded-[5rem] overflow-hidden border border-white/10"
            >
              <Image
                src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80"
                alt="Dark Coffee"
                fill
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              <div className="absolute bottom-12 left-12 right-12">
                <div className="p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl">
                  <p className="text-2xl italic font-light">"Standardization should never mean sacrificing purity."</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section id="innovation" className="py-40 bg-[#121110] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[#C5A059]/5 rounded-full blur-[12rem] -mr-20 -mt-20" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-32">
            <Badge className="mb-6 bg-white/5 text-white/40 border-none uppercase tracking-[0.4em] font-display">Technology</Badge>
            <h2 className="text-6xl md:text-9xl font-display font-black uppercase italic mb-8">
              Purity at <br />
              <span className="text-[#C5A059]">Scale.</span>
            </h2>
            <p className="text-xl md:text-2xl font-light opacity-60 max-w-3xl mx-auto leading-relaxed italic">
              Our lyophilized formulations and IoT-integrated smart vending redefine the standard of luxury hospitality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Lyophilized",
                subtitle: "Flavor Locked",
                desc: "Proprietary freeze-drying technology that preserves every aromatic molecule."
              },
              {
                icon: Cpu,
                title: "IoT Smart",
                subtitle: "Cloud Control",
                desc: "Real-time monitoring and predictive maintenance for consistent perfection."
              },
              {
                icon: ShieldCheck,
                title: "Pure Tech",
                subtitle: "Zero Additives",
                desc: "Engineered to deliver barista-grade coffee without a single chemical filler."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative p-12 rounded-[4rem] bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-all overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <item.icon className="w-32 h-32 text-[#C5A059]" />
                </div>
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-3xl bg-[#C5A059] flex items-center justify-center mb-8">
                    <item.icon className="text-black w-8 h-8" />
                  </div>
                  <span className="block font-display text-xs uppercase tracking-[0.3em] text-[#C5A059] mb-2">{item.subtitle}</span>
                  <h3 className="text-4xl font-display font-black uppercase mb-6">{item.title}</h3>
                  <p className="opacity-50 font-light leading-relaxed italic">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Drink - Kesariya Rajamrita */}
      <section className="py-40 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[5rem] bg-gradient-to-br from-[#C5A059]/10 to-transparent border border-[#C5A059]/20 overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

            <div className="grid lg:grid-cols-2 gap-20 p-12 md:p-32 items-center">
              <div>
                <Badge className="mb-8 bg-[#C5A059] text-black border-none uppercase tracking-[0.4em] font-display">Signature Blend</Badge>
                <h2 className="text-5xl md:text-6xl xl:text-7xl font-display font-black leading-[0.85] uppercase italic mb-12">
                  Kesariya <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] to-[#E5D1B0]">Rajamrita</span>
                </h2>
                <p className="text-xl md:text-2xl font-light opacity-70 mb-12 leading-relaxed italic">
                  A royal welcome drink. Infused with pure saffron and ancient botanicals, it offers a sensory experience that refreshes both mind and soul.
                </p>
                <ul className="space-y-6">
                  {["Saffron Infused", "100% Natural Botanicals", "Barista Grade"].map((feature, i) => (
                    <li key={i} className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
                      <span className="font-display text-sm uppercase tracking-widest">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-square w-full max-w-[280px] lg:max-w-[340px] mx-auto lg:ml-auto">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full h-full relative"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80"
                    alt="Kesariya Rajamrita"
                    fill
                    className="object-cover rounded-[4rem] shadow-2xl"
                  />
                </motion.div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#C5A059] rounded-full flex items-center justify-center border-8 border-[#0B0A09]">
                  <Star className="text-black w-12 h-12" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Mission */}
      <section id="mission" className="py-40 bg-[#0B0A09] border-y border-white/5 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-32 h-32 bg-[#C5A059]/10 rounded-full flex items-center justify-center mx-auto mb-16"
            >
              <Heart className="text-[#C5A059] w-12 h-12" />
            </motion.div>
            <h2 className="text-6xl md:text-8xl font-display font-black uppercase italic mb-12">
              Empowering <br />
              <span className="text-[#C5A059]">10,000+ Families.</span>
            </h2>
            <p className="text-2xl font-light opacity-60 mb-20 leading-relaxed italic">
              Our social franchise model transforms premium coffee into a bridge for micro-entrepreneurship, creating sustainable impact for marginalized communities.
            </p>

            <div className="grid md:grid-cols-3 gap-12">
              {[
                { icon: Users, label: "Families Empowered", value: "10k+" },
                { icon: Star, label: "Social Model", value: "Ethical" },
                { icon: MapPin, label: "Strategic Partners", value: "IHCL/AI" }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-10 bg-white/[0.02] border border-white/5 rounded-3xl"
                >
                  <stat.icon className="w-8 h-8 text-[#C5A059] mx-auto mb-6" />
                  <div className="text-4xl font-display font-black mb-2 uppercase">{stat.value}</div>
                  <div className="text-xs font-display uppercase tracking-[0.2em] opacity-40">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Franchise Application */}
      <section id="apply" className="py-40 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-2/5">
              <Badge className="mb-6 bg-white/5 text-white/40 border-none uppercase tracking-[0.4em] font-display">Partnership</Badge>
              <h2 className="text-6xl md:text-8xl font-display font-black uppercase italic mb-12">
                Join the <br />
                <span className="text-[#C5A059]">Legacy.</span>
              </h2>
              <p className="text-xl font-light opacity-60 mb-12 italic">
                Whether you are a corporate giant, a campus visionary, or a social impact investor, we invite you to scale perfection with us.
              </p>

              <div className="space-y-10">
                {[
                  { step: "01", title: "Vision Align", desc: "Submit your interest to join our premium network." },
                  { step: "02", title: "Strategic Fit", desc: "Site feasibility and social impact assessment." },
                  { step: "03", title: "Launch Purity", desc: "Deploy perfection and empower a community." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-8">
                    <span className="text-4xl font-display font-black text-[#C5A059]">{step.step}</span>
                    <div>
                      <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-2">{step.title}</h4>
                      <p className="text-sm opacity-40">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-3/5 w-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative p-1 bg-gradient-to-br from-[#C5A059]/20 to-transparent rounded-[4rem]"
              >
                <div className="bg-[#0B0A09] p-12 md:p-20 rounded-[3.9rem] border border-white/5">
                  <FranchiseForm />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#C5A059] rounded-2xl flex items-center justify-center">
                <Coffee className="text-black w-7 h-7" />
              </div>
              <span className="text-xl font-display font-black tracking-tight uppercase italic text-[#F5F2ED]">Pure Essencia</span>
            </div>

            <div className="flex gap-12 font-display text-xs uppercase tracking-[0.4em] opacity-40">
              <a href="#" className="hover:text-[#C5A059] transition-colors">Instagram</a>
              <a href="#" className="hover:text-[#C5A059] transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-[#C5A059] transition-colors">Privacy</a>
            </div>

            <p className="font-display text-[10px] uppercase tracking-[0.2em] opacity-20">
              © 2026 Pure Essencia Smart Vending Pvt Ltd.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
