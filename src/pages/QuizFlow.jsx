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
        extremeF: "Wait for total inspiration and let flow dictate actions",
        extremeM: "Map out highly structured strategies and execute intensely"
    },
    {
        id: 2,
        question: "How do you primarily approach money and wealth mapping?",
        extremeF: "An energy that flows to me effortlessly through pure alignment",
        extremeM: "A concrete tool I earn through logic, structure, and intense work"
    },
    {
        id: 3,
        question: "When things aren't working out, you usually struggle more with...",
        extremeF: "Procrastinating, detaching, and waiting for the 'vibe' to be right",
        extremeM: "Overworking, burning out, and trying to brute-force the outcome"
    },
    {
        id: 4,
        question: "How do you define a 'successful' timeline?",
        extremeF: "Achieving deep emotional resonance and expansive lifestyle flow",
        extremeM: "Hitting hard metrics and concrete achievements by strict target dates"
    }
];

export default function QuizFlow() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0); 
    const [answers, setAnswers] = useState({ 0: 50, 1: 50, 2: 50, 3: 50 }); // 0 = F, 100 = M
    
    // Lead Form State
    const [form, setForm] = useState({ name: '', email: '', phone: '' });
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [terminalLine, setTerminalLine] = useState(0);

    // Calculate background resonance based on current answers
    const currentMScore = Object.values(answers).reduce((acc, val) => acc + val, 0) / (Object.keys(answers).length * 100);
    
    // Smooth env shifting
    useEffect(() => {
        // Red hue (M) vs Blue/Purple hue (F)
        const bgShift = document.getElementById('bg-env');
        if(bgShift) {
            bgShift.style.background = `radial-gradient(circle at center, rgba(${Math.floor(currentMScore * 100)}, 20, ${Math.floor((1 - currentMScore) * 100)}, 0.05), transparent 60%)`;
        }
    }, [answers]);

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

    const handleSliderChange = (val) => {
        setAnswers(prev => ({ ...prev, [currentStep]: parseInt(val) }));
    };

    const confirmAnswerAndProceed = () => {
        playSubtleThud();
        if (currentStep < questions.length) {
            setTimeout(() => {
                setCurrentStep(prev => prev + 1);
            }, 200);
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        playChime();
        
        let mTotal = 0;
        let fTotal = 0;
        Object.values(answers).forEach(val => {
            mTotal += (val / 100);
            fTotal += ((100 - val) / 100);
        });
        
        let resultType = 'BALANCED';
        if (mTotal > 2.5) resultType = 'MASCULINE';
        if (fTotal > 2.5) resultType = 'FEMININE';

        localStorage.setItem('duality_result', resultType);
        localStorage.setItem('duality_user', form.name);
        // Normalize out of 4 for the results page visualizer
        localStorage.setItem('duality_m_score', mTotal * (4 / (mTotal+fTotal)));
        localStorage.setItem('duality_f_score', fTotal * (4 / (mTotal+fTotal)));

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
                    
                    <div className="bg-background-darker border border-primary/20 p-6 font-mono text-left text-xs uppercase tracking-widest text-primary h-32 overflow-hidden relative shadow-[0_0_30px_rgba(234,194,122,0.1)]">
                         <div className="absolute top-0 left-0 w-1 h-full bg-primary animate-pulse"></div>
                         {["> INITIATING DIAGNOSTIC CORE...", "> SCANNING QUANTUM SIGNATURE...", "> ISOLATING SUBCONSCIOUS STRUCTURAL RATIO...", "> MAPPING MASCULINE/FEMININE VECTORS...", "> COMPILING FINAL PROTOCOL..."].map((line, idx) => (
                             <p key={idx} className={`mb-2 transition-opacity duration-300 ${idx <= terminalLine ? 'opacity-100' : 'opacity-0'}`}>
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

                <div className="w-full max-w-2xl mx-auto bg-background-darker p-8 border border-primary/20 shadow-2xl relative">
                    {/* Draggable Diagnostic Slider */}
                    <div className="relative pt-6 pb-2">
                        <input 
                            type="range" 
                            min="0" max="100" 
                            value={answers[currentStep]} 
                            onChange={(e) => { handleSliderChange(e.target.value); playSubtleThud(); }}
                            onMouseUp={playSubtleThud}
                            onTouchEnd={playSubtleThud}
                            className="w-full h-1 bg-primary/20 rounded-lg appearance-none cursor-pointer focus:outline-none"
                            style={{
                                background: `linear-gradient(to right, rgba(234,194,122,0.8) ${answers[currentStep]}%, rgba(234,194,122,0.1) ${answers[currentStep]}%)`
                            }}
                        />
                        {/* Custom range thumb styling is handled with CSS, but standard styling looks fine mostly */}
                        
                        <div className="flex justify-between items-start mt-8">
                            <span className="text-secondary/70 text-xs md:text-sm w-1/3 text-left font-sans italic opacity-80">{q.extremeF}</span>
                            <div className="text-primary font-mono text-[10px] uppercase tracking-widest border border-primary/30 px-3 py-1 bg-background/50 rounded-full mx-4">
                                Calibrating Map
                            </div>
                            <span className="text-secondary/70 text-xs md:text-sm w-1/3 text-right font-sans italic opacity-80">{q.extremeM}</span>
                        </div>
                    </div>
                </div>

                <div className="mt-16 flex justify-center relative z-20 gap-8">
                     {currentStep > 0 && (
                        <button onClick={() => { setCurrentStep(prev => prev - 1); playSubtleThud(); }} className="text-secondary/40 hover:text-primary transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-mono py-4 px-6 border border-transparent hover:border-primary/20 bg-background-darker">
                            <ArrowLeft className="w-4 h-4" /> Resync
                        </button>
                    )}
                    <button onClick={confirmAnswerAndProceed} className="bg-primary text-background-darker font-bold uppercase tracking-widest py-4 px-10 hover:bg-white transition-all shadow-[0_0_15px_rgba(234,194,122,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center gap-3">
                        {currentStep === questions.length - 1 ? 'Process Diagnostic' : 'Establish Alignment'} <ArrowRight className="w-4 h-4"/>
                    </button>
                </div>
            </div>
        </main>
    );
}
