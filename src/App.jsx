import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ArrowRight, Check, X, ChevronLeft, ChevronRight } from 'lucide-react';

import QuizLanding from './pages/QuizLanding';
import QuizFlow from './pages/QuizFlow';
import QuizResults from './pages/QuizResults';

gsap.registerPlugin(ScrollTrigger);

const Button = ({ children, className = '' }) => (
  <a href="https://apply.irahmorffi.com/application" target="_blank" rel="noreferrer" 
     className={`inline-block bg-primary text-background-darker font-bold text-xs md:text-sm px-6 md:px-8 py-3 md:py-4 uppercase tracking-widest hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(234,194,122,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] ${className}`}>
    {children}
  </a>
);

const Hero = () => {
  const ref = useRef(null);
  
  useEffect(() => {
    gsap.fromTo('.hero-anim', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.1 }
    );
  }, []);

  return (
    <section ref={ref} className="pt-16 pb-24 px-6 flex flex-col items-center justify-center relative overflow-hidden bg-background">
      {/* Background Glow */}
      <div className="absolute top-0 right-1/2 translate-x-1/2 w-[800px] h-[800px] bg-primary opacity-[0.04] blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1000px] mx-auto w-full flex flex-col items-center text-center relative z-10 pt-10">
        
        {/* ICP Callout & Banner */}
        <div className="hero-anim mb-8 flex flex-col items-center gap-3 w-full">
          <span className="text-primary text-sm md:text-base font-serif italic tracking-wider">
            For High Achieving Men & Women
          </span>
          <div className="bg-primary/10 border border-primary/20 px-6 py-2">
            <p className="text-secondary text-xs font-bold tracking-widest uppercase">
              Exclusive & Hands-On Cohort Begins March 12th | <span className="text-primary">Only 15 Spots Left</span>
            </p>
          </div>
        </div>
        
        {/* Main Headline */}
        <h1 className="hero-anim font-serif uppercase text-center mb-10 max-w-6xl mx-auto px-4 drop-shadow-xl">
          <span className="block text-4xl md:text-6xl lg:text-[5.5rem] leading-[1.05] tracking-tight text-white font-semibold mb-4">
            Build a Soul-Led Life in 16 Weeks
          </span>
          <span className="block text-xl md:text-3xl lg:text-[2.5rem] text-primary tracking-wide">
             WITHOUT LIMITING PATTERNS OR BURNOUT
          </span>
        </h1>

        {/* Video Player */}
        <div className="hero-anim w-full max-w-5xl aspect-video rounded-sm overflow-hidden border border-primary/30 shadow-[0_0_50px_rgba(20,15,10,0.8)] relative group mb-10 bg-black">
          {/* Custom HD Thumbnail Overlay to prevent blurriness */}
          <div className="absolute inset-0 z-20 transition-opacity duration-500 cursor-pointer flex items-center justify-center bg-black hover:opacity-90" onClick={(e) => {
               e.currentTarget.style.display = 'none';
               document.getElementById('main-vsl-video').src += '&autoplay=1';
          }}>
              <img src="https://img.youtube.com/vi/9FUESWCRUV8/maxresdefault.jpg" alt="Video Thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-80" />
              <div className="relative z-30 w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center shadow-2xl transition-transform hover:scale-110">
                   <Play className="w-10 h-10 text-white fill-current ml-1" />
              </div>
          </div>
          
          <iframe 
            id="main-vsl-video"
            src="https://www.youtube.com/embed/9FUESWCRUV8?controls=1&rel=0&vq=hd1080" 
            title="VSL Video" 
            className="absolute inset-0 w-full h-full object-cover z-10"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen>
          </iframe>
        </div>

        {/* Call to Action */}
        <div className="hero-anim flex flex-col items-center gap-4">
          <Button className="md:px-12 md:py-5 md:text-base text-black bg-primary drop-shadow-[0_0_20px_rgba(234,194,122,0.3)]">
            Book Your Application Call Here
          </Button>
          <p className="text-secondary/40 text-xs uppercase tracking-widest font-mono">Secure your spot today</p>
        </div>

      </div>
    </section>
  );
};

const ProcessFeatures = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo('.feature-col', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
      }
    );
  }, []);

  const features = [
    {
       text: "Expand your ability to tap into higher & altered stated of consciousness to reality shift. Gain time, freedom, fulfillment & clarity while making more money and impact in this world.",
       icon: (
         <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary stroke-[0.5] fill-none group-hover:stroke-white transition-colors duration-500" strokeLinecap="round" strokeLinejoin="round">
           <polygon className="origin-center animate-[spin_30s_linear_infinite]" points="50,15 85,75 15,75" />
           <polygon className="origin-center animate-[spin_30s_linear_infinite_reverse]" points="50,85 15,25 85,25" />
           <circle cx="50" cy="50" r="40" strokeDasharray="2 4" className="origin-center animate-[spin_60s_linear_infinite]" />
           <circle cx="50" cy="50" r="15" />
         </svg>
       )
    },
    {
       text: "How you can shed what holds you back using my subconscious reprogramming blueprint to stop functioning from survival & break free from the parts of you resisting more money, more freedom & more alignment.",
       icon: (
         <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary stroke-[0.5] fill-none group-hover:stroke-white transition-colors duration-500" strokeLinecap="round" strokeLinejoin="round">
           <g className="origin-center animate-[spin_45s_linear_infinite]">
             <circle cx="50" cy="50" r="40" strokeDasharray="1 3" />
             <path d="M50 10 A 40 40 0 0 1 90 50 A 40 40 0 0 1 50 90 A 40 40 0 0 1 10 50 A 40 40 0 0 1 50 10" />
             <path d="M10 50 Q 50 10 90 50 Q 50 90 10 50" />
             <path d="M50 10 Q 90 50 50 90 Q 10 50 50 10" />
             <circle cx="50" cy="50" r="8" />
           </g>
         </svg>
       )
    },
    {
       text: "HOW to shed what holds you back using Quantum Subconscious Reprogramming to integrate your dark side, step out of survival & Quantum Jump into soul aligned success.",
       icon: (
         <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary stroke-[0.5] fill-none group-hover:stroke-white transition-colors duration-500" strokeLinecap="round" strokeLinejoin="round">
           <polygon className="origin-center animate-[spin_20s_linear_infinite]" points="50,10 84.6,30 84.6,70 50,90 15.4,70 15.4,30" />
           <polygon className="origin-center animate-[spin_40s_linear_infinite_reverse]" points="50,20 76,35 76,65 50,80 24,65 24,35" />
           <line x1="15.4" y1="30" x2="84.6" y2="70" className="origin-center animate-[spin_20s_linear_infinite]" />
           <line x1="15.4" y1="70" x2="84.6" y2="30" className="origin-center animate-[spin_20s_linear_infinite]" />
           <line x1="50" y1="10" x2="50" y2="90" className="origin-center animate-[spin_20s_linear_infinite]" />
           <circle cx="50" cy="50" r="10" />
         </svg>
       )
    },
    {
       text: "My exact framework to become a confident reality creator & step into your authentic power to build WEALTH through FLOW.",
       icon: (
         <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary stroke-[0.5] fill-none group-hover:stroke-white transition-colors duration-500" strokeLinecap="round" strokeLinejoin="round">
           <path className="origin-center animate-[spin_35s_linear_infinite]" d="M50 5 L62 38 L95 50 L62 62 L50 95 L38 62 L5 50 L38 38 Z" />
           <path className="origin-center animate-[spin_25s_linear_infinite_reverse]" d="M50 20 L58 42 L80 50 L58 58 L50 80 L42 58 L20 50 L42 42 Z" />
           <circle cx="50" cy="50" r="30" strokeDasharray="3 6" className="origin-center animate-[spin_50s_linear_infinite]" />
           <circle cx="50" cy="50" r="6" />
         </svg>
       )
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 px-6 lg:px-20 relative bg-background-darker border-y border-primary/10">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-secondary/90 uppercase leading-none mb-24 max-w-2xl tracking-wide">
          In this Cohort, You'll<br/> <span className="text-primary">Gain All Of This</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 cursor-default">
          {features.map((feature, i) => (
            <div key={i} className="feature-col flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-500">
               <div className="w-32 h-32 md:w-40 md:h-40 mb-8 relative opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700">
                 {feature.icon}
               </div>
               <p className="text-secondary/70 text-[13px] leading-relaxed max-w-[280px]">
                 {feature.text}
               </p>
               <div className="mt-8 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent group-hover:via-primary transition-colors duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProvenMethod = () => {
    const sectionRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        "/testimonials_v2/1.jpg",
        "/testimonials_v2/2.jpg",
        "/testimonials_v2/3.jpg",
        "/testimonials_v2/4.jpg",
        "/testimonials_v2/5.jpg"
    ];

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    };

    useEffect(() => {
        gsap.fromTo('.proven-anim',
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 1, stagger: 0.2, scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } }
        );
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 lg:px-20 bg-background max-w-full flex flex-col items-center overflow-hidden">
          <div className="w-full max-w-[1400px] mx-auto">
            <div className="w-full mb-16 relative z-10">
                <h2 className="proven-anim text-4xl md:text-5xl lg:text-7xl font-serif text-secondary uppercase leading-[0.9] max-w-3xl tracking-tight">
                    This Isn't Theory<br/>Or Motivation...<br/>
                    <span className="text-primary">It's A Proven<br/>Method That Works</span>
                </h2>
            </div>

            <div className="proven-anim w-full flex flex-col md:flex-row items-center justify-center gap-10 bg-background-card border border-primary/5 p-8 rounded-sm shadow-2xl relative z-10">
                {/* Embedded Testimonial Video */}
                <div className="w-full md:w-1/2 aspect-video bg-black rounded-sm overflow-hidden border border-primary/20">
                     <iframe 
                        src="https://www.youtube.com/embed/a1DffwH_glE?controls=1&rel=0" 
                        title="Testimonial Video" 
                        className="w-full h-full object-cover"
                        allowFullScreen>
                    </iframe>
                </div>
                
                {/* Functional Testimonial Slider */}
                <div className="w-full md:w-1/2 flex flex-col items-center text-center">
                    <div className="bg-background-darker p-8 lg:p-12 border border-primary/5 shadow-inner w-full min-h-[350px] flex flex-col justify-between">
                        <div className="flex-grow flex items-center justify-center overflow-hidden">
                            <img 
                                src={testimonials[currentIndex]} 
                                alt={`Testimonial ${currentIndex + 1}`}
                                className="max-h-[220px] object-contain rounded-md shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-opacity duration-300"
                            />
                        </div>
                        <div className="flex justify-center items-center gap-8 mt-8 border-t border-primary/10 pt-6 min-h-[50px]">
                            <button onClick={prevTestimonial} className="text-secondary/40 hover:text-primary transition-colors p-2 hover:-translate-x-1 duration-300">
                                <ChevronLeft className="w-6 h-6" />
                            </button>
                            <span className="text-primary/40 font-mono text-xs">{currentIndex + 1} / {testimonials.length}</span>
                            <button onClick={nextTestimonial} className="text-secondary/40 hover:text-primary transition-colors p-2 hover:translate-x-1 duration-300">
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="proven-anim mt-20 text-center w-full">
                <Button>Book Your Application Call Here</Button>
            </div>
          </div>
        </section>
    );
};

const TextBlockA = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.stuck-text p',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' } }
            );
            gsap.fromTo('.stuck-graphic',
                { opacity: 0, scale: 0.9, rotate: -15 },
                { opacity: 1, scale: 1, rotate: 0, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' } }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 lg:px-20 bg-background-darker border-t border-primary/10 overflow-hidden relative">
            <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <div className="flex flex-col relative z-10">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary uppercase leading-[0.9] tracking-tight mb-8 drop-shadow-md">
                        Why Most High<br/>Achievers Stay<br/>Stuck
                    </h2>
                    
                    {/* The "Stuck" Esoteric Graphic */}
                    <div className="stuck-graphic mt-4 relative w-64 h-64 md:w-80 md:h-80 mx-auto lg:mx-0 opacity-80 pointer-events-none">
                        <svg viewBox="0 0 100 100" className="w-full h-full fill-none drop-shadow-2xl" strokeLinecap="round">
                            {/* Outer boundary representing limitations */}
                            <circle cx="50" cy="50" r="45" className="stroke-white/20 stroke-[0.3]" strokeDasharray="1 4" />
                            
                            {/* Tangled inner paths */}
                            <g className="origin-center animate-[spin_40s_linear_infinite]">
                                <path d="M20 50 Q 50 10 80 50 T 20 50" className="stroke-primary/30 stroke-[0.5]" />
                                <path d="M50 20 Q 90 50 50 80 T 50 20" className="stroke-primary/30 stroke-[0.5]" />
                            </g>
                            
                            {/* Conflicting mechanical rings */}
                            <circle cx="50" cy="50" r="35" className="stroke-white/10 stroke-[0.2] origin-center animate-[spin_20s_linear_infinite_reverse]" strokeDasharray="15 5" />
                            <circle cx="50" cy="50" r="25" className="stroke-primary/40 stroke-[0.4] origin-center animate-[spin_15s_linear_infinite]" strokeDasharray="4 6" />
                            
                            {/* Center focal point */}
                            <circle cx="50" cy="50" r="3" className="fill-red-500/80 animate-pulse" />
                            <circle cx="50" cy="50" r="8" className="stroke-red-500/30 stroke-[0.5]" />
                        </svg>
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background-darker"></div>
                    </div>
                </div>
                
                <div className="stuck-text text-secondary/70 space-y-6 text-sm lg:text-[15px] leading-relaxed font-sans max-w-2xl relative z-10">
                    <p>I spent years investing thousands of dollars, traveling the world to study with masters & mystics, testing countless methods on myself. I dedicated myself to intensive training in self and reality mastery for effortless manifestation.</p>
                    <p>And after years of trial and error, I finally cracked the code.</p>
                    <p className="font-bold text-secondary text-base border-l-2 border-primary pl-4 my-8">Here's the truth: most high achievers stay stuck because they're trying to piece it all together on their own.</p>
                    <p>They're overwhelmed with conflicting information, quick-fix tactics, distracted by modalities and frustrated when nothing really sticks.</p>
                    <p className="italic text-primary font-serif text-xl lg:text-2xl mt-8">But what if you didn't have to spend years guessing?</p>
                    <p>What if you had a clear, proven process that showed you exactly how to align your energy, rewire your subconscious, and manifest with ease?</p>
                    <p>That's why I created <strong className="text-secondary font-semibold">The Quantum Alignment Formula</strong>, a step-by-step path to create real, lasting transformation without the years of confusion, struggle, or wasted effort.</p>
                </div>
            </div>
        </section>
    );
};

const TextBlockB = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.manifest-text p',
                { opacity: 0, x: 20 },
                { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' } }
            );
            gsap.fromTo('.vesica-glow',
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 lg:px-20 bg-background border-t border-background-darker relative overflow-hidden">
            {/* Giant Abstract Floating Vesica Piscis in Background */}
            <div className="absolute top-1/2 left-[20%] -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03] pointer-events-none rotate-45 hidden lg:block">
               <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary fill-none" strokeWidth="0.5">
                  <circle cx="40" cy="50" r="30" />
                  <circle cx="60" cy="50" r="30" />
               </svg>
            </div>

            <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 relative z-10 items-start">
                <div className="flex flex-col">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-secondary uppercase leading-[0.9] tracking-tight mb-12 drop-shadow-md">
                        This Isn't Some<br/>'Vision Board' Or<br/>'Manifestation'<br/>BS... <span className="text-primary block mt-4">This Gets<br/>Real Results</span>
                    </h2>
                    
                    <Button className="hidden lg:inline-block self-start z-20">Book Your Application Call Here</Button>

                    {/* The "Alignment" Esoteric Graphic: Vesica Piscis */}
                    <div className="vesica-glow mt-16 relative w-72 h-40 opacity-90 mx-auto lg:mx-0 group pointer-events-none">
                        <svg viewBox="0 0 200 100" className="w-full h-full fill-none transition-transform duration-[3s] ease-out group-hover:scale-105" strokeWidth="0.5">
                            {/* Masculine (Left, structured logic) */}
                            <circle cx="70" cy="50" r="35" className="stroke-white/30" />
                            <polygon points="70,15 100,67 40,67" className="stroke-white/20 origin-[70px_50px] animate-[spin_40s_linear_infinite]" />
                            
                            {/* Feminine (Right, cosmic flow) */}
                            <circle cx="130" cy="50" r="35" className="stroke-primary/60" />
                            <circle cx="130" cy="50" r="25" strokeDasharray="2 6" className="stroke-primary/40 origin-[130px_50px] animate-[spin_30s_linear_infinite_reverse]" />
                            
                            {/* Intersection (The Womb of Creation / Alignment) */}
                            <path d="M 100 31.7 A 35 35 0 0 1 100 68.3 A 35 35 0 0 1 100 31.7 Z" className="fill-primary/30 stroke-primary glow-path animate-pulse" />
                            
                            <text x="50" y="52" className="text-[10px] fill-white/40 font-mono tracking-widest uppercase" textAnchor="middle">Masculine</text>
                            <text x="150" y="52" className="text-[10px] fill-primary/40 font-mono tracking-widest uppercase" textAnchor="middle">Feminine</text>
                        </svg>
                        {/* Core glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary/20 blur-2xl animate-pulse"></div>
                    </div>
                </div>

                <div className="manifest-text text-secondary/70 space-y-6 text-sm lg:text-[15px] leading-relaxed font-sans max-w-2xl relative z-10 bg-background/50 backdrop-blur-sm p-4 rounded-lg">
                    <p>Most people struggle with manifestation not because they "aren't spiritual enough," but because they're manifesting from an imbalanced state.</p>
                    <p><strong className="text-secondary font-semibold">Here's the truth:</strong> you were taught manifestation through half-truths and surface level tricks when real creation is from inner alignment. When your inner world is fragmented or stuck in fear, your outer world will always reflect it. As within, so without.</p>
                    <p>The ancients understood subconscious (the feminine) = womb of creation. Whatever is planted there, through thought, feeling, or image, will grow.</p>
                    <p>Manifestation isn't about wanting more. It's about becoming the energy that creates more. And that energy flows from the harmony between your inner masculine (conscious mind: will, order, direction) and inner feminine (subconscious mind: magnetic, fertile, creative power).</p>
                    <p className="border-l-2 border-primary/50 pl-4 my-6 italic text-secondary font-serif text-lg">When these two are aligned, manifestation stops being wishful thinking and starts becoming reality.</p>
                    <p>But as a high achiever, if you're here its because you are somehow disconnected and looking to expand in all areas of your life without burnout which means you lean too in the masculine energy.</p>
                    <p>When you repress the heart (the feminine), leading to empty action taking that doesn't gain the results you desire.</p>
                    <p className="text-primary font-bold text-base mt-8">This is what we will harmonize in order to get you to that success that flows and feels damn GOOD.</p>
                    
                    <div className="mt-12 lg:hidden border-t border-primary/20 pt-8">
                        <Button className="w-full text-center">Book Your Application Call Here</Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

const SplitAudienceSection = ({ title, bgImage, imagePos = "right", list, isX = false }) => {
    const ref = useRef(null);
    useEffect(() => {
        gsap.fromTo(ref.current.querySelectorAll('li'),
            { opacity: 0, x: isX ? 20 : -20 },
            { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, scrollTrigger: { trigger: ref.current, start: 'top 60%' } }
        );
    }, [isX]);

    return (
        <section ref={ref} className="relative py-32 lg:py-48 flex items-center overflow-hidden border-t border-primary/5 border-b border-background-darker/50 bg-background-darker">
            {/* Parallax Background */}
            <div 
                className="absolute inset-0 z-0 bg-cover bg-center bg-fixed opacity-[0.15] transform scale-105"
                style={{ backgroundImage: `url(${bgImage})`, filter: 'contrast(1.2) sepia(0.3) brightness(0.8)' }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-0"></div>
            {isX && <div className="absolute inset-0 bg-gradient-to-l from-background via-background/80 to-transparent z-0"></div>}

            <div className={`relative z-10 max-w-[1400px] mx-auto w-full px-6 flex ${imagePos === 'left' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-2xl ${imagePos === 'left' ? 'text-right' : 'text-left'}`}>
                    <h2 className="text-4xl lg:text-6xl font-serif text-secondary uppercase mb-10 drop-shadow-lg tracking-tight">
                        {title}
                    </h2>
                    <ul className="space-y-6">
                         <p className="text-secondary/80 font-bold text-sm lg:text-base mb-6 drop-shadow-md">
                            {isX ? "" : "You are a high achieving man or woman sick of having imbalanced masculine & feminine energy blocking or slowing you down from becoming a magnet to your desires"}
                         </p>
                        {list.map((item, i) => (
                            <li key={i} className={`flex items-start gap-4 ${imagePos === 'left' ? 'flex-row-reverse' : ''}`}>
                                <div className="mt-1 flex-shrink-0">
                                    {isX ? <X className="w-5 h-5 text-red-500" /> : <Check className="w-5 h-5 text-primary" />}
                                </div>
                                <span className="text-secondary/80 text-[15px] leading-relaxed drop-shadow-md">{item}</span>
                            </li>
                        ))}
                    </ul>
                    
                    {isX && (
                        <div className="mt-12 w-full flex justify-end">
                             <Button>Book Your Application Call Here</Button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

const FounderBio = () => {
    return (
        <section className="py-32 px-6 lg:px-20 bg-background-darker">
            <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <div>
                   <span className="text-primary text-sm md:text-base font-serif italic tracking-wide mb-2 block">
                      Hi, I am Irah Morffi
                   </span>
                   <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif text-secondary uppercase leading-[0.9] tracking-tight mb-8">
                       Founder Of The<br/><span className="text-primary">Quantum<br/>Alignment Method</span>
                   </h2>
                   
                   <div className="text-secondary/70 space-y-6 text-[13px] lg:text-sm leading-relaxed font-sans max-w-lg mt-12">
                       <p>I am a metaphysics researcher and subconscious reprogramming specialist, dedicated to helping high achievers break free from limiting mental patterns keeping them empty & burnout to activate their highest potential.</p>
                       <p>With a deep understanding of quantum principles and ancient esoteric teachings, I've guided over 1,000 people in rewiring their subconscious minds, aligning with their true selves & becoming confident reality creators.</p>
                       <p>For the past 7 years, I've been decoding how reality really works. Not the surface-level modern spiritual stuff you see online now a days.</p>
                       <p>The true ancient energy principles secret societies preserved, those that mystics lived by, the science behind the quantum field, and the subconscious patterns shaping your entire life.</p>
                       <p>I've poured myself through travel, studies, research, integration & overall studied as many sacred, scientific, and esoteric texts I can get my hands on.</p>
                       <p className="text-primary italic border-l-2 border-primary/40 pl-4 py-2 text-base">I am here to help people magnetize their desires effortlessly. Through the kind of inner alignment to the higher intelligent source that rewires your identity and bends reality in your favor.</p>
                   </div>
                </div>

                <div className="w-full flex flex-col items-center">
                    <div className="relative group w-full flex justify-center mb-8">
                        <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 blur-[100px] transition-opacity duration-700 pointer-events-none"></div>
                        <img 
                            src="https://irahmorffi.com/wp-content/uploads/2026/01/DSC06843_optim-768x1152.jpg" 
                            alt="Irah Morffi" 
                            className="relative z-10 rounded-sm w-[80%] lg:w-[70%] border border-primary/10 shadow-[0_20px_50px_rgba(20,15,10,0.8)] filter brightness-90 group-hover:brightness-110 transition-all duration-700 object-cover"
                            style={{ aspectRatio: '3/4' }}
                        />
                    </div>
                    
                    {/* Social Banners balanced under the image */}
                    <div className="flex flex-wrap justify-center gap-4 w-[80%] lg:w-[70%]">
                        <div className="flex items-center gap-3 bg-background border border-primary/20 px-4 py-2.5 rounded-sm shadow-md group hover:border-primary/50 transition-colors flex-1 min-w-[140px] justify-center">
                           <svg viewBox="0 0 24 24" className="w-5 h-5 text-red-500 fill-current group-hover:scale-110 transition-transform">
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                           </svg>
                           <div className="flex flex-col text-left">
                               <span className="text-secondary font-bold text-sm leading-tight">51.6K</span>
                               <span className="text-secondary/50 text-[10px] uppercase tracking-wider font-mono">Subscribers</span>
                           </div>
                        </div>
                        
                        <div className="flex items-center gap-3 bg-background border border-primary/20 px-4 py-2.5 rounded-sm shadow-md group hover:border-primary/50 transition-colors flex-1 min-w-[140px] justify-center">
                           <svg viewBox="0 0 24 24" className="w-5 h-5 text-pink-500 fill-current group-hover:scale-110 transition-transform">
                               <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                           </svg>
                           <div className="flex flex-col text-left">
                               <span className="text-secondary font-bold text-sm leading-tight">246K</span>
                               <span className="text-secondary/50 text-[10px] uppercase tracking-wider font-mono">Followers</span>
                           </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const FinalCTA = () => {
    return (
        <section className="py-32 px-6 lg:px-20 bg-background flex flex-col items-center text-center">
             <h2 className="text-4xl lg:text-5xl font-serif text-secondary uppercase tracking-tight mb-12">
                 It's Time To Live<br/><span className="text-primary">Your Best Life</span>
             </h2>

             <div className="relative max-w-2xl w-full aspect-[16/9] mb-12 group overflow-hidden border border-primary/10 rounded-sm">
                  <img 
                      src="https://irahmorffi.com/wp-content/uploads/2026/01/DSC06735_optim-1024x683.jpg" 
                      alt="Candlelight Reading by Irah" 
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
             </div>

             <Button>Book Your Application Call Here</Button>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-[#0A0704] pt-20 pb-12 px-6 lg:px-20 text-secondary/50 text-[11px] uppercase tracking-widest font-sans border-t border-primary/5">
             <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 border-b border-primary/10 pb-12 mb-12">
                  <div className="space-y-4 flex flex-col items-start">
                      <span className="text-secondary/80 font-bold mb-2">Quick Links</span>
                      <a href="#" className="hover:text-primary transition-colors">Home</a>
                      <a href="#about" className="hover:text-primary transition-colors">About Irah</a>
                      <a href="#" className="hover:text-primary transition-colors">Services</a>
                  </div>
                  <div className="space-y-4 flex flex-col items-start">
                      <span className="text-secondary/80 font-bold mb-2 invisible">Quick Links</span>
                      <a href="#" className="hover:text-primary transition-colors">FAQ</a>
                      <a href="#" className="hover:text-primary transition-colors">Contact</a>
                  </div>
                  <div className="space-y-4 flex flex-col items-start">
                      <span className="text-secondary/80 font-bold mb-2">Follow Irah</span>
                      <div className="flex gap-4 p-1">
                          <a href="#" className="w-6 h-6 border border-secondary/20 rounded-full flex items-center justify-center hover:border-primary transition-colors hover:text-primary">in</a>
                          <a href="#" className="w-6 h-6 border border-secondary/20 rounded-full flex items-center justify-center hover:border-primary transition-colors hover:text-primary">yt</a>
                      </div>
                  </div>
             </div>
             <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                 <div>© 2026 | Design matched to original | All Rights Reserved</div>
                 <div className="flex gap-6">
                     <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
                     <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
                 </div>
             </div>
        </footer>
    );
};

function VSL() {
  return (
    <main className="bg-background text-secondary selection:bg-primary/30 selection:text-secondary font-sans overflow-x-hidden">
      <Hero />
      <ProcessFeatures />
      <ProvenMethod />
      <TextBlockA />
      <TextBlockB />
      
      <SplitAudienceSection 
          title={<>This is for <span className="text-primary">You If...</span></>}
          bgImage="https://irahmorffi.com/wp-content/uploads/2026/01/DSC06698_optim-scaled.jpg"
          imagePos="right"
          list={[
              "You are serious about changing your current situation",
              "You've done mindset work but hit a brick wall in manifestation or get inconsistent results",
              "You're ready to have structure to help you step out of restlessness, emptiness or misalignment and master redirecting your energy without burning out",
              "You're ready to unlock the depths of your mind and step into your authentic self",
              "You're ready to invest in yourself to get long term solid results"
          ]}
      />

      <SplitAudienceSection 
          title={<>This is <span className="text-red-400">Not For You If...</span></>}
          bgImage="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000&auto=format&fit=crop"
          imagePos="left"
          isX={true}
          list={[
              "You are not willing to dedicate time and effort into your transformation",
              "You're not willing face your darkness AKA your repressed self (Shadow)",
              "You're not committed to changing your life",
              "You're not ready to step into the unknown and let go of what holds you back",
              "You're not ready to make a high level investment into your desired reality"
          ]}
      />

      <FounderBio />
      <FinalCTA />
      <Footer />
    </main>
  );
}

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<QuizLanding />} />
            <Route path="/quiz" element={<QuizFlow />} />
            <Route path="/results" element={<QuizResults />} />
            <Route path="/vsl" element={<VSL />} />
        </Routes>
    );
}
