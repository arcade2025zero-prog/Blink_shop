/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { 
  Gift, 
  Printer, 
  MapPin, 
  Phone, 
  Instagram, 
  ChevronRight, 
  PenTool, 
  Wallet, 
  Key, 
  FileText,
  Zap,
  Star,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

const SERVICES = [
  {
    title: "CUSTOM GIFTS",
    brand: "BLINKCRAFT",
    description: "Personalized keychains, wallets, and more. Made for you.",
    icon: <Gift className="w-8 h-8" />,
    color: "bg-violet-500",
    gridSpan: "md:col-span-2 md:row-span-2",
    image: "https://picsum.photos/seed/gift1/800/800"
  },
  {
    title: "PRINTING",
    brand: "JAIN ONLINE",
    description: "High-speed color & B/W prints.",
    icon: <Printer className="w-8 h-8" />,
    color: "bg-orange-500",
    gridSpan: "md:col-span-1 md:row-span-1",
    image: "https://picsum.photos/seed/print1/400/400"
  },
  {
    title: "STATIONERY",
    brand: "ARUNA",
    description: "School & Office essentials.",
    icon: <Sparkles className="w-8 h-8" />,
    color: "bg-emerald-500",
    gridSpan: "md:col-span-1 md:row-span-1",
    image: "https://picsum.photos/seed/stationery1/400/400"
  },
  {
    title: "CORPORATE",
    brand: "BLINKCRAFT",
    description: "Bulk orders for your team.",
    icon: <Zap className="w-8 h-8" />,
    color: "bg-blue-500",
    gridSpan: "md:col-span-2 md:row-span-1",
    image: "https://picsum.photos/seed/corp1/800/400"
  }
];

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroRotate = useTransform(scrollYProgress, [0, 0.2], [0, -5]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-violet-500 selection:text-white">
      {/* Floating Nav */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center font-display text-lg">B</div>
            <span className="font-display text-xl tracking-wider hidden sm:block">BLINKCRAFT</span>
          </div>
          
          <div className="flex items-center gap-6 text-xs font-bold tracking-widest uppercase">
            <a href="#work" className="hover:text-violet-400 transition-colors">Work</a>
            <a href="#services" className="hover:text-violet-400 transition-colors">Services</a>
            <a href="#contact" className="hover:text-violet-400 transition-colors">Contact</a>
          </div>

          <a 
            href="tel:9691001008"
            className="bg-violet-600 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-tighter hover:bg-white hover:text-black transition-all active:scale-95"
          >
            Get in touch
          </a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
          <motion.div 
            style={{ rotate: heroRotate, scale: heroScale }}
            className="relative z-10 text-center px-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="inline-block px-4 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
                Indore's Finest Gifting Studio
              </span>
              <h1 className="font-display text-[15vw] lg:text-[12vw] leading-[0.85] uppercase tracking-tighter mb-8">
                BLINK <br />
                <span className="text-transparent stroke-text">CRAFT</span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-slate-400 text-sm md:text-lg max-w-md mx-auto font-medium leading-relaxed mb-12"
            >
              We turn ordinary objects into extraordinary memories. Personalize your world with a blink.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, type: "spring" }}
              className="flex flex-wrap justify-center gap-4"
            >
              <button className="group relative px-10 py-5 bg-white text-black rounded-full font-black uppercase tracking-tighter overflow-hidden transition-all hover:pr-14">
                <span className="relative z-10">Start Creating</span>
                <ArrowUpRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" />
              </button>
            </motion.div>
          </motion.div>

          {/* Floating Elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div 
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[20%] left-[10%] w-24 h-24 bg-violet-600/20 rounded-3xl blur-2xl" 
            />
            <motion.div 
              animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[20%] right-[10%] w-32 h-32 bg-orange-600/20 rounded-full blur-3xl" 
            />
            
            {/* Visual Accents */}
            <div className="absolute top-[15%] right-[15%] animate-float">
              <Star className="w-12 h-12 text-violet-500 fill-violet-500 opacity-20" />
            </div>
            <div className="absolute bottom-[15%] left-[15%] animate-float animation-delay-2000">
              <Zap className="w-10 h-10 text-orange-500 fill-orange-500 opacity-20" />
            </div>
          </div>

          {/* Marquee */}
          <div className="absolute bottom-12 w-full overflow-hidden border-y border-white/5 py-4 bg-white/2 backdrop-blur-sm">
            <div className="flex whitespace-nowrap animate-marquee">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex items-center gap-8 px-4">
                  <span className="font-display text-4xl opacity-20 uppercase tracking-widest">PERSONALIZE IT</span>
                  <Star className="w-6 h-6 text-violet-500 opacity-20" />
                  <span className="font-display text-4xl opacity-20 uppercase tracking-widest">BLINK IT</span>
                  <Star className="w-6 h-6 text-violet-500 opacity-20" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bento Grid Services */}
        <section id="services" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-6xl md:text-8xl leading-none uppercase mb-6">
                OUR <br /> <span className="text-violet-500">SERVICES</span>
              </h2>
              <p className="text-slate-500 font-medium">Everything from custom engraving to high-speed printing. We handle it all with Gen Z energy and professional precision.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/20">01</div>
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/20">/</div>
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/20">04</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 0.98 }}
                className={`${service.gridSpan} group relative rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 p-8 flex flex-col justify-between`}
              >
                <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                <div className="relative z-10 flex justify-between items-start">
                  <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center shadow-2xl`}>
                    {service.icon}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                <div className="relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-violet-400 mb-2 block">{service.brand}</span>
                  <h3 className="font-display text-4xl uppercase leading-none mb-2">{service.title}</h3>
                  <p className="text-slate-400 text-sm font-medium max-w-[200px]">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Categories / Quick Items */}
        <section id="work" className="py-32 bg-white text-black rounded-[4rem]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="font-display text-7xl md:text-9xl leading-[0.85] uppercase mb-12">
                  THE <br /> <span className="text-violet-600 italic">COLLECTION</span>
                </h2>
                <div className="space-y-6">
                  {[
                    { name: "Custom Keychains", count: "120+ Designs", icon: <Key /> },
                    { name: "Leather Wallets", count: "Premium Quality", icon: <Wallet /> },
                    { name: "Engraved Pens", count: "Luxury Finish", icon: <PenTool /> },
                    { name: "Digital Prints", count: "Instant Service", icon: <FileText /> },
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ x: 20 }}
                      className="flex items-center justify-between py-6 border-b border-black/10 group cursor-pointer"
                    >
                      <div className="flex items-center gap-6">
                        <span className="font-display text-2xl text-black/20">0{i+1}</span>
                        <h4 className="font-display text-3xl md:text-4xl uppercase">{item.name}</h4>
                      </div>
                      <span className="text-xs font-black uppercase tracking-widest text-black/40 group-hover:text-violet-600 transition-colors">{item.count}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden bg-slate-100">
                  <img 
                    src="https://picsum.photos/seed/collection/800/1000" 
                    alt="Collection" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-violet-600 rounded-full flex items-center justify-center text-white text-center p-6 rotate-12 animate-float">
                  <span className="font-display text-xl leading-none uppercase">Handcrafted with Love</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-violet-600 rounded-[4rem] p-12 md:p-24 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48" />
              
              <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                <div>
                  <h2 className="font-display text-6xl md:text-8xl leading-none uppercase mb-8">
                    LET'S <br /> CREATE <br /> SOMETHING
                  </h2>
                  <p className="text-violet-200 font-medium text-lg mb-12 max-w-md">
                    Ready to start your personalization journey? Visit us in Indore or call us for Pan-India delivery.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <span className="font-bold">247, Clerk Colony, Indore</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                        <Phone className="w-6 h-6" />
                      </div>
                      <span className="font-bold">96910 01008</span>
                    </div>
                  </div>
                </div>

                <div className="bg-black/20 backdrop-blur-xl rounded-[3rem] p-10 border border-white/10">
                  <h3 className="font-display text-3xl uppercase mb-8 text-center">Quick Connect</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <button className="w-full py-6 bg-white text-black rounded-2xl font-black uppercase tracking-tighter hover:bg-violet-200 transition-all flex items-center justify-center gap-4">
                      <Instagram className="w-6 h-6" />
                      Follow on Insta
                    </button>
                    <button className="w-full py-6 bg-black text-white rounded-2xl font-black uppercase tracking-tighter hover:bg-white hover:text-black transition-all flex items-center justify-center gap-4">
                      <Phone className="w-6 h-6" />
                      Call Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-white/5 pt-12">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center font-display text-lg">B</div>
                <span className="font-display text-xl tracking-wider">BLINKCRAFT</span>
              </div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">© 2024 ALL RIGHTS RESERVED / INDORE, INDIA</p>
              <div className="flex gap-6">
                <Instagram className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
                <Star className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 2px white;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
