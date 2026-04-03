import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';

export default function QuizLanding() {
    const sectionRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        gsap.fromTo('.landing-anim',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.1 }
        );
    }, []);

    return (
        <main className="bg-background min-h-screen text-secondary selection:bg-primary/30 font-sans overflow-x-hidden flex flex-col items-center relative">
            
            {/* Spinning Background Geometries */}
            <div className="absolute top-10 -left-64 lg:-left-32 w-96 h-96 opacity-10 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary stroke-[0.3] fill-none" strokeLinecap="round">
                    <polygon className="origin-center animate-[spin_40s_linear_infinite]" points="50,15 85,75 15,75" />
                    <circle cx="50" cy="50" r="40" strokeDasharray="1 3" className="origin-center animate-[spin_60s_linear_infinite_reverse]" />
                </svg>
            </div>
            
            <div className="absolute top-1/2 -right-40 w-[600px] h-[600px] opacity-[0.03] pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full stroke-white stroke-[0.5] fill-none">
                    <circle cx="50" cy="50" r="45" className="origin-center animate-[spin_100s_linear_infinite]" strokeDasharray="10 5" />
                    <circle cx="50" cy="50" r="30" className="origin-center animate-[spin_80s_linear_infinite_reverse]" strokeDasharray="4 8" />
                </svg>
            </div>

            <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary opacity-[0.05] blur-[150px] rounded-full pointer-events-none"></div>

            <div ref={sectionRef} className="max-w-[800px] mx-auto w-full flex flex-col items-center text-center relative z-10 pt-24 pb-16 px-6">
                <div className="landing-anim mb-6 flex flex-col items-center gap-3">
                    <span className="text-primary text-sm md:text-base font-serif italic tracking-wider">
                        Personal Diagnostics
                    </span>
                </div>

                <h1 className="landing-anim text-5xl md:text-7xl lg:text-[7rem] font-serif uppercase leading-[0.95] tracking-tight mb-8 drop-shadow-lg">
                    The Duality <span className="text-primary block mt-2">Quiz</span>
                </h1>

                <p className="landing-anim text-secondary/70 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-12">
                    A diagnostic exactly for high-achievers. Explore your current balance between masculine structural logic and feminine internal dynamics to shape your realities.
                </p>

                <div className="landing-anim grid md:grid-cols-2 gap-6 w-full max-w-2xl text-left mb-16 relative group">
                    <div className="absolute inset-0 bg-primary/5 blur-xl group-hover:bg-primary/20 transition-all duration-700 pointer-events-none -z-10"></div>
                    <div className="bg-background border border-primary/20 shadow-xl p-8 hover:-translate-y-1 transition-transform duration-300">
                        <div className="w-10 h-10 border border-primary/30 rounded-full flex items-center justify-center mb-4 text-primary font-mono text-sm">01</div>
                        <h3 className="text-white font-serif italic text-xl mb-3">Identify Patterns</h3>
                        <p className="text-secondary/60 text-sm leading-relaxed">Discover your dominant inner wirings. Are you the Overdriven Architect or the Floating Oracle?</p>
                    </div>
                    <div className="bg-background border border-primary/20 shadow-xl p-8 hover:-translate-y-1 transition-transform duration-300">
                        <div className="w-10 h-10 border border-primary/30 rounded-full flex items-center justify-center mb-4 text-primary font-mono text-sm">02</div>
                        <h3 className="text-white font-serif italic text-xl mb-3">Align Realities</h3>
                        <p className="text-secondary/60 text-sm leading-relaxed">Receive personalized alignment guidance tailored to harmonizing your specific energetic state.</p>
                    </div>
                </div>

                <div className="landing-anim mb-24">
                    <button onClick={() => navigate('/quiz')} className="inline-block bg-primary text-background-darker font-bold text-sm md:text-base px-12 py-5 uppercase tracking-widest hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(234,194,122,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] rounded-sm group">
                        <span className="flex items-center gap-3">Start The Assessment <span className="group-hover:translate-x-1 transition-transform">→</span></span>
                    </button>
                    <p className="text-secondary/40 text-[10px] uppercase tracking-widest font-mono mt-6">Takes less than 2 minutes • Interactive Diagnostic</p>
                </div>

                {/* About Irah Section */}
                <div className="landing-anim border-t border-primary/10 pt-16 w-full max-w-3xl flex flex-col md:flex-row items-center gap-10 text-left">
                    <img 
                        src="https://irahmorffi.com/wp-content/uploads/2026/01/DSC06843_optim-768x1152.jpg" 
                        alt="Irah Morffi" 
                        className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border border-primary/20 shadow-[0_0_20px_rgba(20,15,10,0.8)]"
                    />
                    <div>
                        <span className="text-primary text-xs uppercase tracking-widest font-mono mb-2 block">Created By</span>
                        <h2 className="text-2xl font-serif text-white uppercase tracking-tight mb-3">Irah Morffi</h2>
                        <p className="text-secondary/60 text-sm leading-relaxed">
                            Metaphysics researcher and subconscious reprogramming specialist. Irah created the Duality Quiz specifically to help driven individuals identify the exact subconscious blocks keeping them in survival mode, so they can Quantum Jump into soul-aligned success.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
