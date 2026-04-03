import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowRight, ArrowLeft } from 'lucide-react';

// --- Sonic Feedback System (Web Audio API) ---
const playSubtleThud = () => {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(60, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        gain.gain.setValueAtTime(0.5, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
    } catch(e) {} // fail silently if audio blocked
};

const playChime = () => {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.8);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8);
        osc.start();
        osc.stop(ctx.currentTime + 0.8);
    } catch(e) {}
};

const questions = [
    {
        id: 1,
        question: "When faced with a challenging goal, my first instinct is to...",
        options: [
            { text: "Map out highly structured strategies and execute intensely", type: "M" },
            { text: "Wait for total inspiration and let flow dictate actions", type: "F" }
        ]
    },
    {
        id: 2,
        question: "How do you primarily approach money and wealth mapping?",
        options: [
            { text: "A concrete tool I earn through logic, structure, and intense work", type: "M" },
            { text: "An energy that flows to me effortlessly through pure alignment", type: "F" }
        ]
    },
    {
        id: 3,
        question: "When things aren't working out, you usually struggle more with...",
        options: [
            { text: "Overworking, burning out, and trying to brute-force the outcome", type: "M" },
            { text: "Procrastinating, detaching, and waiting for the 'vibe' to be right", type: "F" }
        ]
    },
    {
        id: 4,
        question: "How do you define a 'successful' timeline?",
        options: [
            { text: "Hitting hard metrics and concrete achievements by strict target dates", type: "M" },
            { text: "Achieving deep emotional resonance and expansive lifestyle flow", type: "F" }
        ]
    }
];

export default function QuizFlow() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0); 
    const [answers, setAnswers] = useState({}); // {0: 'M', 1: 'F', etc}
    
    // Lead Form State
    const [form, setForm] = useState({ name: '', email: '', phone: '' });
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [terminalLine, setTerminalLine] = useState(0);

    // Calculate background resonance based on current answers
    const mCount = Object.values(answers).filter(val => val === 'M').length;
    const totalAnswered = Object.keys(answers).length;
    const currentMScore = totalAnswered === 0 ? 0.5 : mCount / totalAnswered;
    
    // Smooth env shifting
    useEffect(() => {
        // Red hue (M) vs Blue/Purple hue (F)
        const bgShift = document.getElementById('bg-env');
        if(bgShift) {
            bgShift.style.background = `radial-gradient(circle at center, rgba(${Math.floor(currentMScore * 100)}, 20, ${Math.floor((1 - currentMScore) * 100)}, 0.05), transparent 60%)`;
        }
    }, [answers, currentMScore]);

    useEffect(() => {
        gsap.fromTo('.quiz-anim',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', clearProps: 'all' }
        );
    }, [currentStep]);

    // Matrix Terminal Effect during analysis
    useEffect(() => {
        if (isAnalyzing) {
            const lines = [
                "> INITIATING DIAGNOSTIC CORE...",
                "> SCANNING QUANTUM SIGNATURE...",
                "> ISOLATING SUBCONSCIOUS STRUCTURAL RATIO...",
                "> MAPPING MASCULINE/FEMININE VECTORS...",
                "> COMPILING ARCHITECT PROTOCOL..."
            ];
            lines.forEach((_, i) => {
                setTimeout(() => setTerminalLine(i), i * 600);
            });
        }
    }, [isAnalyzing]);

    const handleOptionSelect = (type) => {
        playSubtleThud();
        setAnswers(prev => ({ ...prev, [currentStep]: type }));
        setTimeout(() => {
            setCurrentStep(prev => prev + 1);
        }, 400); // slight delay for feel
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        playChime();
        
        const counts = { M: 0, F: 0 };
        Object.values(answers).forEach(val => counts[val]++);
        
        let resultType = 'BALANCED';
        if (counts.M > 2) resultType = 'MASCULINE';
        if (counts.F > 2) resultType = 'FEMININE';

        localStorage.setItem('duality_result', resultType);
        localStorage.setItem('duality_user', form.name);
        
        // Normalize out of 4 for the results page visualizer
        localStorage.setItem('duality_m_score', counts.M);
        localStorage.setItem('duality_f_score', counts.F);

        setIsAnalyzing(true);
        setTimeout(() => {
            navigate('/results');
        }, 3500);
    };

    // --- RENDER ANALYZING STATE ---
    if (isAnalyzing) {
        return (
            <main className="bg-background min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 opacity-20 pointer-events-none animate-pulse"></div>
                
                <div className="text-center relative z-10 w-full max-w-lg">
                    <div className="w-32 h-32 mx-auto mb-10 relative">
                         <div className="absolute inset-0 border border-primary/30 rounded-none animate-[spin_4s_linear_infinite]"></div>
                         <div className="absolute inset-2 border border-primary/50 rounded-full animate-[spin_2s_linear_infinite_reverse]"></div>
                         <div className="absolute inset-8 border border-white/40 rounded-full animate-[spin_6s_linear_infinite]"></div>
                    </div>
                    
                    <div className="bg-background-darker border border-primary/20 p-6 font-mono text-left text-xs uppercase tracking-widest text-primary h-[200px] overflow-hidden relative shadow-[0_0_30px_rgba(234,194,122,0.1)]">
                         <div className="absolute top-0 left-0 w-1 h-full bg-primary animate-pulse"></div>
                         {["> INITIATING DIAGNOSTIC CORE...", "> SCANNING QUANTUM SIGNATURE...", "> ISOLATING SUBCONSCIOUS STRUCTURAL RATIO...", "> MAPPING MASCULINE/FEMININE VECTORS...", "> COMPILING FINAL PROTOCOL..."].map((line, idx) => (
                             <p key={idx} className={`mb-3 transition-opacity duration-300 ${idx <= terminalLine ? 'opacity-100' : 'opacity-0'}`}>
                                 {line}
                             </p>
                         ))}
                    </div>
                </div>
            </main>
        );
    }

    // --- RENDER LEAD CAPTURE ---
    if (currentStep >= questions.length) {
        return (
            <main className="bg-background min-h-screen flex items-center justify-center p-6 quiz-anim relative overflow-hidden">
                <div id="bg-env" className="absolute inset-0 transition-all duration-[2s] pointer-events-none"></div>
                <div className="max-w-[450px] w-full bg-background-darker/80 backdrop-blur-xl border border-primary/20 p-10 shadow-[0_0_50px_rgba(20,15,10,0.9)] relative z-10 group">
                    <div className="text-center relative z-10 mb-10">
                        <div className="w-16 h-16 mx-auto mb-6 relative">
                            <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
                            <div className="absolute inset-2 border border-primary/50 rounded-full animate-[spin_5s_linear_infinite_reverse]"></div>
                            <div className="absolute inset-0 flex items-center justify-center text-primary font-serif italic text-2xl">?</div>
                        </div>
                        <h2 className="text-3xl font-serif text-secondary uppercase tracking-widest mb-4">Diagnostic Processing</h2>
                        <p className="text-secondary/60 text-sm leading-relaxed">Enter your details below to process your diagnostic logic array.</p>
                    </div>

                    <form onSubmit={handleFormSubmit} className="relative z-10 space-y-6">
                        <div className="group/input">
                            <label className="block text-secondary/70 text-[10px] uppercase tracking-widest mb-2 font-mono transition-colors">Full Name</label>
                            <input required type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} 
                                   className="w-full bg-background border-b border-primary/20 p-3 text-white focus:outline-none focus:border-primary transition-colors focus:bg-primary/5 font-sans" placeholder="e.g. Elena R." />
                        </div>
                        <div className="group/input">
                            <label className="block text-secondary/70 text-[10px] uppercase tracking-widest mb-2 font-mono transition-colors">Email Address</label>
                            <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} 
                                   className="w-full bg-background border-b border-primary/20 p-3 text-white focus:outline-none focus:border-primary transition-colors focus:bg-primary/5 font-sans" placeholder="your@email.com" />
                        </div>
                        <div className="group/input">
                            <label className="block text-secondary/70 text-[10px] uppercase tracking-widest mb-2 font-mono transition-colors">Phone Number</label>
                            <input required type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} 
                                   className="w-full bg-background border-b border-primary/20 p-3 text-white focus:outline-none focus:border-primary transition-colors focus:bg-primary/5 font-sans" placeholder="+1 (555) 000-0000" />
                        </div>
                        
                        <button type="submit" className="w-full bg-primary text-background-darker font-bold uppercase tracking-widest py-5 hover:bg-white transition-all duration-300 mt-8 shadow-[0_0_20px_rgba(234,194,122,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] flex items-center justify-center gap-3">
                            Reveal My Alignment <ArrowRight className="w-5 h-5 animate-pulse" />
                        </button>
                    </form>
                </div>
            </main>
        );
    }

    // --- RENDER QUESTIONS ---
    const q = questions[currentStep];
    const progressPercent = ((currentStep) / questions.length) * 100;

    return (
        <main className="bg-background min-h-screen flex flex-col justify-center items-center px-6 relative quiz-anim overflow-hidden">
            <div id="bg-env" className="absolute inset-0 transition-all duration-1000 pointer-events-none z-0"></div>
            
            {/* Minimal top progress bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-background-darker z-20">
                <div className="h-full bg-primary transition-all duration-500 shadow-[0_0_10px_rgba(234,194,122,0.5)]" style={{ width: `${progressPercent}%` }}></div>
            </div>

            <div className="w-full max-w-[900px] relative z-10 mt-10">
                <div className="mb-24 text-center flex flex-col items-center">
                    <span className="text-secondary/60 font-mono text-xs uppercase tracking-widest mb-6 block border border-secondary/10 px-4 py-1.5 rounded-full">
                        Diagnostic Phase 0{currentStep + 1}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif text-secondary leading-[1.2] max-w-3xl px-4 drop-shadow-lg">
                        {q.question}
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6 w-full">
                    {q.options.map((opt, i) => (
                        <button 
                            key={i}
                            onClick={() => handleOptionSelect(opt.type)}
                            className="group relative bg-background-darker border border-primary/20 hover:border-primary p-10 md:p-12 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,15,10,0.8)] overflow-hidden"
                        >
                            {/* Option hover glow effect */}
                            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500 ease-out pointer-events-none"></div>
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
                            
                            <div className="flex flex-col gap-6 relative z-10">
                                <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${answers[currentStep] === opt.type ? 'border-primary bg-primary/20' : 'border-primary/30 group-hover:border-primary group-hover:bg-primary/10'}`}>
                                    <span className="text-primary font-serif text-xl">{i === 0 ? 'A' : 'B'}</span>
                                </div>
                                <span className="text-secondary/90 text-base md:text-lg leading-relaxed font-sans block">{opt.text}</span>
                            </div>
                        </button>
                    ))}
                </div>

                <div className="mt-16 flex justify-center relative z-20 gap-8">
                     {currentStep > 0 && (
                        <button onClick={() => { setCurrentStep(prev => prev - 1); playSubtleThud(); }} className="text-secondary/40 hover:text-primary transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-mono py-4 px-6 border border-transparent hover:border-primary/20 bg-background-darker">
                            <ArrowLeft className="w-4 h-4" /> Go Back
                        </button>
                    )}
                </div>
            </div>
        </main>
    );
}
