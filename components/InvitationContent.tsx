import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Heart, Music, Star, Sparkles, Flame, ArrowUpRight } from 'lucide-react';

// Floating Particle
interface FloatingParticleProps {
  style: React.CSSProperties;
}

const FloatingParticle: React.FC<FloatingParticleProps> = ({ style }) => (
  <div 
    className="absolute rounded-full bg-yellow-200/60 blur-[0.5px] animate-pulse" 
    style={{ ...style, animation: `float ${10 + Math.random() * 20}s linear infinite, fade ${2 + Math.random() * 3}s ease-in-out infinite alternate` }} 
  />
);

export const InvitationContent: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Target Date: March 10, 2026 00:00:00 IST
    const targetDate = new Date("2026-03-10T00:00:00+05:30");

    const calculateTime = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
         // Stop timer if date passed
         setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime(); // Initial call
    const timer = setInterval(calculateTime, 1000);

    return () => clearInterval(timer);
  }, []);
  
  // Generate random particles
  const particles: React.CSSProperties[] = Array.from({ length: 50 }).map((_, i) => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    width: `${1 + Math.random() * 2}px`,
    height: `${1 + Math.random() * 2}px`,
    animationDelay: `${Math.random() * 5}s`,
    opacity: Math.random() * 0.7
  }));

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Standard section reveal
          if (entry.target.classList.contains('reveal-section')) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
          }
          // Card specific reveal with zoom
          if (entry.target.classList.contains('reveal-card')) {
            entry.target.classList.add('opacity-100', 'scale-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'scale-95', 'translate-y-8');
          }
        }
      });
    }, { threshold: 0.1 });

    const sections = document.querySelectorAll('.reveal-section, .reveal-card');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const events = [
    {
      id: 1,
      title: "Haldi Ceremony",
      location: "Own House",
      desc: "A splash of yellow and a day full of joy.",
      date: "08",
      month: "MAR",
      year: "2026",
      icon: <Sparkles size={20} className="text-yellow-500" />,
      image: "https://images.unsplash.com/photo-1605218427368-2231c5a93259?q=80&w=2600&auto=format&fit=crop",
      mapLink: "https://www.google.com/maps/search/?api=1&query=New+Delhi"
    },
    {
      id: 2,
      title: "Mehandi Ceremony",
      location: "Own House",
      desc: "Adorning hands with henna and love.",
      date: "09",
      month: "MAR",
      year: "2026",
      icon: <Heart size={20} className="text-green-500" />,
      image: "https://images.unsplash.com/photo-1596752044813-f965d1b7454c?q=80&w=2670&auto=format&fit=crop",
      mapLink: "https://www.google.com/maps/search/?api=1&query=New+Delhi"
    },
    {
      id: 3,
      title: "Sangeet Night",
      location: "Own House",
      desc: "An evening of music, dance, and celebration.",
      date: "09",
      month: "MAR",
      year: "2026",
      icon: <Music size={20} className="text-pink-500" />,
      image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?q=80&w=2574&auto=format&fit=crop",
      mapLink: "https://www.google.com/maps/search/?api=1&query=New+Delhi"
    },
    {
      id: 4,
      title: "The Wedding",
      location: "The Green Lounge Banquet, Shalimar Bagh, New Delhi",
      desc: "The moment our forever begins.",
      date: "10",
      month: "MAR",
      year: "2026",
      icon: <Flame size={20} className="text-orange-500" />,
      image: "https://images.unsplash.com/photo-1583934555026-17a118e55270?q=80&w=2670&auto=format&fit=crop",
      mapLink: "https://www.google.com/maps/search/?api=1&query=The+Green+Lounge+Banquet,+Shalimar+Bagh,+New+Delhi"
    }
  ];

  return (
    <div ref={scrollRef} className="w-full min-h-screen overflow-y-auto overflow-x-hidden relative text-slate-100 scroll-smooth">
      {/* Premium Background Layer for the rest of the page */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
         {particles.map((style, i) => (
           <FloatingParticle key={i} style={style} />
         ))}
         <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-[-20%] right-[5%] w-[500px] h-[500px] bg-yellow-700/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Hero Section - Replaced with Image Background */}
      <section 
        className="min-h-screen w-full flex flex-col items-center justify-end pb-12 relative z-20 bg-cover bg-center bg-no-repeat"
        style={{ 
          // Beautiful Indian Wedding Background
          backgroundImage: `url('https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=2070&auto=format&fit=crop')`,
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)' 
        }}
      >
        {/* Overlay to ensure navigation visibility if needed, though image is primary */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>

        <div className="absolute bottom-8 animate-bounce cursor-pointer opacity-80 hover:opacity-100 transition-opacity z-30">
           <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-yellow-500/80 drop-shadow-md">Scroll</span>
              <div className="w-[1px] h-12 bg-gradient-to-b from-yellow-500 to-transparent shadow-[0_0_10px_rgba(234,179,8,0.8)]"></div>
           </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="reveal-section opacity-0 translate-y-10 transition-all duration-1000 py-16 bg-[#010208]/80 backdrop-blur-md border-b border-yellow-900/30 relative z-20">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
         <div className="max-w-4xl mx-auto px-4 flex flex-col items-center relative">
            <h3 className="font-['Cinzel'] text-xl md:text-2xl text-yellow-500/80 mb-12 tracking-[0.3em] uppercase flex items-center gap-4">
               <span className="w-12 h-[1px] bg-yellow-500/50"></span>
               The Royal Union Begins In
               <span className="w-12 h-[1px] bg-yellow-500/50"></span>
            </h3>
            
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                {[
                  { value: timeLeft.days, label: 'Days' },
                  { value: timeLeft.hours, label: 'Hours' },
                  { value: timeLeft.minutes, label: 'Minutes' },
                  { value: timeLeft.seconds, label: 'Seconds' }
                ].map((item, index) => (
                  <div key={index} className="flex flex-col items-center group cursor-default">
                      <div className="relative">
                        <div className="absolute -inset-4 bg-yellow-500/10 rounded-full blur-xl group-hover:bg-yellow-500/20 transition-all duration-500"></div>
                        <span className="relative font-['Cinzel'] text-4xl md:text-7xl text-yellow-100 drop-shadow-[0_0_15px_rgba(234,179,8,0.4)] font-bold tabular-nums">
                            {String(item.value).padStart(2, '0')}
                        </span>
                      </div>
                      <span className="text-[10px] md:text-sm text-yellow-600 uppercase tracking-[0.4em] mt-4 font-serif">{item.label}</span>
                  </div>
                ))}
            </div>
         </div>
      </section>

      {/* The Story Section - Enhanced & Royal */}
      <section className="reveal-section opacity-0 translate-y-10 transition-all duration-1000 py-32 px-4 relative z-20 overflow-hidden">
        {/* Decorative Background Elements for this section */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.03)_0%,transparent_70%)] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative">
           {/* Ornate Frame Container */}
           <div className="relative bg-black/40 backdrop-blur-md border border-yellow-500/30 p-8 md:p-16 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] group hover:border-yellow-500/50 transition-all duration-700">
              
              {/* Corner Ornaments */}
              <div className="absolute top-0 left-0 w-16 h-16 md:w-24 md:h-24 border-t-2 border-l-2 border-yellow-500/40 rounded-tl-3xl -translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700 flex items-start justify-start p-2">
                 <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              </div>
              <div className="absolute top-0 right-0 w-16 h-16 md:w-24 md:h-24 border-t-2 border-r-2 border-yellow-500/40 rounded-tr-3xl translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700 flex items-start justify-end p-2">
                 <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              </div>
              <div className="absolute bottom-0 left-0 w-16 h-16 md:w-24 md:h-24 border-b-2 border-l-2 border-yellow-500/40 rounded-bl-3xl -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700 flex items-end justify-start p-2">
                 <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              </div>
              <div className="absolute bottom-0 right-0 w-16 h-16 md:w-24 md:h-24 border-b-2 border-r-2 border-yellow-500/40 rounded-br-3xl translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700 flex items-end justify-end p-2">
                 <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              </div>

              {/* Inner Decorative Border */}
              <div className="absolute inset-4 border border-yellow-500/10 rounded-xl pointer-events-none"></div>

              {/* Content */}
              <div className="text-center relative z-10">
                 <div className="flex justify-center mb-6">
                    <Heart className="text-yellow-500 animate-pulse drop-shadow-[0_0_15px_rgba(234,179,8,0.6)]" size={40} fill="rgba(234,179,8,0.2)" />
                 </div>
                 
                 <h3 className="font-['Great_Vibes'] text-4xl md:text-5xl text-yellow-500/90 mb-2 drop-shadow-md">Arpit & Jyoti</h3>
                 <h2 className="font-['Cinzel'] text-2xl md:text-4xl text-yellow-100 mb-8 tracking-wider uppercase drop-shadow-lg">
                    A Match Made in Heaven
                 </h2>

                 <div className="flex items-center justify-center gap-4 mb-8 opacity-60">
                    <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-yellow-500"></div>
                    <div className="rotate-45 w-2 h-2 border border-yellow-500"></div>
                    <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-yellow-500"></div>
                 </div>

                 <p className="font-serif text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto italic">
                   <span className="text-6xl float-left mr-3 mt-[-15px] font-['Great_Vibes'] text-yellow-500 drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">O</span>
                   ur journey began with a simple hello and blossomed into a lifetime of love. 
                   With the blessings of our parents and the grace of the Almighty, 
                   we are stepping into a new chapter of togetherness. We seek your love and presence 
                   as we tie the knot and promise to be each other's forever.
                 </p>

                 <div className="mt-12 flex justify-center">
                    <div className="px-6 py-2 border-t border-b border-yellow-500/20 text-yellow-500/60 text-xs md:text-sm uppercase tracking-[0.3em] font-cinzel">
                        We invite you to celebrate our union
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Timeline Section - Redesigned as Royal Table/Cards */}
      <section className="reveal-section opacity-0 translate-y-10 transition-all duration-1000 py-32 bg-gradient-to-b from-blue-950/30 to-transparent relative z-20">
        <h2 className="font-['Cinzel'] text-4xl md:text-5xl text-yellow-100 mb-16 text-center tracking-wide drop-shadow-lg">
           <span className="block text-lg font-serif italic text-yellow-500 mb-2 normal-case">The Celebrations</span>
           Order of Events
        </h2>
        
        <div className="max-w-5xl mx-auto px-4 md:px-6 relative flex flex-col gap-8">
           
           {events.map((event, index) => (
             <div 
                key={event.id}
                className="reveal-card opacity-0 scale-95 translate-y-8 transition-all duration-1000 ease-out relative overflow-hidden rounded-xl border border-yellow-500/30 bg-blue-950/40 backdrop-blur-sm group hover:border-yellow-500/60 shadow-xl"
                style={{ transitionDelay: `${index * 150}ms` }}
             >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                  {/* Image Column */}
                  <div className="md:col-span-4 h-48 md:h-auto overflow-hidden relative">
                     <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent to-blue-950/80 z-10 opacity-60"></div>
                     <img 
                        src={event.image} 
                        alt={event.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 grayscale-[30%] group-hover:grayscale-0"
                     />
                     <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md p-2 rounded-full border border-yellow-500/30">
                        {event.icon}
                     </div>
                  </div>

                  {/* Details Column */}
                  <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-center border-b md:border-b-0 md:border-r border-yellow-500/10 relative">
                     <h3 className="text-2xl md:text-3xl font-serif text-yellow-100 mb-2 group-hover:text-yellow-400 transition-colors">
                        {event.title}
                     </h3>
                     
                     <div className="flex flex-col gap-2 mb-3">
                        <div className="flex items-start gap-2 text-yellow-600 text-xs tracking-[0.1em] uppercase font-bold">
                            <MapPin size={14} className="mt-[2px] flex-shrink-0" />
                            <span className="leading-tight">{event.location}</span>
                        </div>
                        <a 
                            href={event.mapLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-[10px] text-yellow-500/60 hover:text-yellow-400 border border-yellow-500/20 hover:border-yellow-500/40 rounded px-2 py-1 w-fit transition-all"
                        >
                           <span>View Location</span>
                           <ArrowUpRight size={10} />
                        </a>
                     </div>

                     <p className="text-slate-300 italic font-serif leading-relaxed opacity-80">
                        {event.desc}
                     </p>
                  </div>

                  {/* Time/Date Column */}
                  <div className="md:col-span-2 p-6 flex flex-row md:flex-col items-center justify-between md:justify-center bg-black/20 gap-2">
                     <div className="text-right md:text-center">
                        <span className="block text-4xl md:text-5xl font-['Cinzel'] text-yellow-500 font-bold leading-none drop-shadow-[0_0_10px_rgba(234,179,8,0.3)]">
                           {event.date}
                        </span>
                        <span className="block text-sm md:text-lg text-yellow-200/60 font-serif tracking-widest mt-1 uppercase">
                           {event.month}
                        </span>
                        <span className="block text-xs text-yellow-500/40 tracking-widest mt-0">
                           {event.year}
                        </span>
                     </div>
                  </div>
                </div>
             </div>
           ))}

        </div>
      </section>

      {/* Map Section */}
      <section className="reveal-section opacity-0 translate-y-10 transition-all duration-1000 py-20 px-4 relative z-20">
        <h2 className="font-['Cinzel'] text-3xl md:text-4xl text-yellow-100 mb-10 text-center tracking-wide drop-shadow-lg">
           The Royal Venue
        </h2>
        <div className="max-w-5xl mx-auto relative group">
           <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
           <div className="relative w-full h-[400px] rounded-xl overflow-hidden border border-yellow-500/30 shadow-2xl bg-[#0a1025]">
               <iframe 
                 width="100%" 
                 height="100%" 
                 id="gmap_canvas" 
                 src="https://maps.google.com/maps?q=The+Green+Lounge+Banquet,+Shalimar+Bagh,+New+Delhi&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                 frameBorder="0" 
                 scrolling="no" 
                 marginHeight={0} 
                 marginWidth={0}
                 className="opacity-90 hover:opacity-100 transition-opacity duration-500 grayscale-[20%] hover:grayscale-0"
               ></iframe>
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 pointer-events-none">
                  <p className="text-yellow-100 font-serif text-lg">The Green Lounge Banquet</p>
                  <p className="text-yellow-500/80 text-xs uppercase tracking-widest">Shalimar Bagh, New Delhi</p>
               </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 text-center border-t border-blue-900/20 bg-[#010208] relative z-20">
        <Star className="w-6 h-6 text-blue-300 mx-auto mb-4 opacity-50" />
        <h3 className="font-['Cinzel'] text-2xl text-blue-200 mb-2">Arpit & Jyoti</h3>
        <p className="text-blue-300/60 text-xs tracking-[0.2em] uppercase">Mar 10, 2026 • New Delhi</p>
      </footer>
    </div>
  );
};