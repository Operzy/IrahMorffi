import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';

export default function QuizResults() {
    const navigate = useNavigate();

    // In a real app we'd load this from an API or State Management tool.
    // Assuming simple local storage usage here.
    const resultType = localStorage.getItem('duality_result') || 'BALANCED';
    const userName = localStorage.getItem('duality_user') || 'Creator';

    useEffect(() => {
        gsap.fromTo('.results-anim',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.1 }
        );
    }, []);

    const mScore = parseInt(localStorage.getItem('duality_m_score')) || 2;
    const fScore = parseInt(localStorage.getItem('duality_f_score')) || 2;
    const totalScore = mScore + fScore || 4;
    
    // Calculate percentages for the graph
    const mPercent = Math.round((mScore / totalScore) * 100);
    const fPercent = Math.round((fScore / totalScore) * 100);

    const content = {
        MASCULINE: {
            title: "The Overdriven Architect",
            subtitle: "Masculine Dominant",
            desc: "You have incredible willpower, structure, and ability to execute. However, leaning too far into your masculine wiring means you struggle with burnout, feeling disconnected from your intuition, and forcing outcomes that leave you empty.",
            action: "To step into true quantum creation, you must begin to harmonize your receptive feminine energy. It's time to stop pushing and learn how to magnetize.",
            icon: (
                <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-primary fill-none mx-auto mb-6 drop-shadow-[0_0_15px_rgba(234,194,122,0.3)]">
                    <polygon points="50,10 90,50 50,90 10,50" className="stroke-[1.5] origin-center animate-[spin_20s_linear_infinite]" />
                    <rect x="30" y="30" width="40" height="40" className="stroke-[0.5] origin-center animate-[spin_15s_linear_infinite_reverse]" />
                    <line x1="50" y1="10" x2="50" y2="90" className="stroke-[1]" />
                    <line x1="10" y1="50" x2="90" y2="50" className="stroke-[1]" />
                    <circle cx="50" cy="50" r="4" className="fill-primary animate-pulse" />
                </svg>
            )
        },
        FEMININE: {
            title: "The Floating Oracle",
            subtitle: "Feminine Dominant",
            desc: "You are deeply connected to the vision, incredibly intuitive, and understand flow. But leaning too deeply into the feminine without masculine structure leads to procrastination, lack of real grounding in the material world, and waiting forever for the 'perfect alignment'.",
            action: "To bring your massive visions into physical reality, you need boundaries, logic, and structure. It's time to build the vessel to hold your powerful energy.",
            icon: (
                <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-primary fill-none mx-auto mb-6 drop-shadow-[0_0_15px_rgba(234,194,122,0.3)]">
                    <circle cx="50" cy="50" r="40" className="stroke-[1.5]" />
                    <circle cx="50" cy="50" r="30" strokeDasharray="5 5" className="stroke-[0.5] origin-center animate-[spin_20s_linear_infinite]" />
                    <path d="M 10 50 Q 30 20 50 50 T 90 50" className="stroke-[1] animate-pulse" />
                    <circle cx="50" cy="50" r="6" className="fill-primary/50" />
                </svg>
            )
        },
        BALANCED: {
            title: "The Ascended Creator",
            subtitle: "Dynamic Alignment",
            desc: "You possess a powerful foundation of both structure and flow. You know when to push and when to receive. However, even masters hit glass ceilings.",
            action: "Your next level requires shedding deep subconscious blocks you can't see yet. It's time to fine-tune your energetic blueprint for massive leaps.",
            icon: (
                <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-primary fill-none mx-auto mb-6 drop-shadow-[0_0_15px_rgba(234,194,122,0.3)]">
                    <circle cx="40" cy="50" r="25" className="stroke-[1] origin-[40px_50px] animate-[spin_10s_linear_infinite]" />
                    <circle cx="60" cy="50" r="25" className="stroke-[1] origin-[60px_50px] animate-[spin_10s_linear_infinite_reverse]" />
                    <path d="M 50 31.6 A 25 25 0 0 1 50 68.4 A 25 25 0 0 1 50 31.6 Z" className="fill-primary/40 stroke-primary animate-pulse" />
                </svg>
            )
        }
    };

    const data = content[resultType];

    return (
        <main className="bg-background min-h-screen text-secondary selection:bg-primary/30 font-sans py-24 px-6 relative overflow-hidden flex flex-col items-center">
            {/* Background Graphic */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="max-w-[800px] w-full text-center relative z-10">
                <span className="results-anim text-primary text-sm md:text-base font-serif italic tracking-wider block mb-4">
                    Analysis Complete, {userName}
                </span>
                
                {data.icon}
                <h1 className="results-anim text-4xl md:text-6xl font-serif uppercase tracking-tight mb-2 text-white">
                    {data.title}
                </h1>
                <h2 className="results-anim text-xl font-mono text-primary/70 tracking-widest uppercase mb-12 border-b border-primary/20 pb-8 mx-auto w-max px-8">
                    {data.subtitle}
                </h2>

                <div className="results-anim bg-background-darker border border-primary/20 p-8 md:p-12 text-left mb-16 shadow-2xl relative w-full">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary/50"></div>
                    
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="w-full md:w-1/2">
                            <h3 className="text-2xl font-serif text-white mb-6 uppercase">Your Diagnostic Profile</h3>
                            <p className="text-secondary/80 leading-relaxed text-sm md:text-base mb-6">{data.desc}</p>
                            <p className="text-primary leading-relaxed text-sm md:text-base italic font-serif bg-primary/5 p-4 border-l-2 border-primary">{data.action}</p>
                        </div>

                        {/* Interactive Data Data */}
                        <div className="w-full md:w-1/2 bg-background p-6 border border-primary/10 rounded-sm">
                            <h4 className="text-xs font-mono uppercase tracking-widest text-primary/70 mb-6 text-center border-b border-primary/10 pb-4">Internal Dynamic Mapping</h4>
                            
                            <div className="space-y-6">
                                {/* Masculine Bar */}
                                <div>
                                    <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-secondary/60 mb-2">
                                        <span>Logic / Structure (Masculine)</span>
                                        <span>{mPercent}%</span>
                                    </div>
                                    <div className="w-full bg-background-darker h-2 overflow-hidden rounded-full border border-primary/5">
                                        <div className="bg-primary h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(234,194,122,0.8)]" style={{ width: `${mPercent}%` }}></div>
                                    </div>
                                </div>

                                {/* Feminine Bar */}
                                <div>
                                    <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-secondary/60 mb-2">
                                        <span>Vision / Flow (Feminine)</span>
                                        <span>{fPercent}%</span>
                                    </div>
                                    <div className="w-full bg-background-darker h-2 overflow-hidden rounded-full border border-primary/5">
                                        <div className="bg-white/80 h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,255,255,0.8)]" style={{ width: `${fPercent}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="results-anim bg-primary/10 border border-primary/30 p-10 md:p-14 flex flex-col items-center mt-12 shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"></div>
                    
                    <div className="w-16 h-16 border border-primary/40 rounded-full flex items-center justify-center mb-6 relative">
                         <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-[spin_5s_linear_infinite]"></div>
                         <ArrowRight className="w-8 h-8 text-primary" />
                    </div>

                    <h3 className="text-2xl md:text-3xl font-serif text-white uppercase mb-4 text-center">Ready To Rewire Your Subconscious?</h3>
                    <p className="text-secondary/70 text-base mb-10 max-w-xl mx-auto text-center leading-relaxed">
                        I've prepared a comprehensive protocol mapping out the exact path to harmonize your energy. Watch the free breakdown of the methodology and apply to work directly with me and my team.
                    </p>
                    <button onClick={() => navigate('/vsl')} className="w-full md:w-auto bg-primary text-background-darker font-bold flex items-center justify-center gap-3 text-sm md:text-base px-12 py-5 uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-[0_0_30px_rgba(234,194,122,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] hover:-translate-y-1">
                        Watch The Framework & Apply Now
                    </button>
                </div>
            </div>
        </main>
    );
}
