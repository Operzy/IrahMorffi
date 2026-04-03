import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const questions = [
    {
        id: 1,
        question: "When faced with a challenging goal, my first instinct is to...",
        options: [
            { text: "Map out a step-by-step strategy and execute intensely.", type: "M" },
            { text: "Feel into the vision and let inspiration and flow dictate my actions.", type: "F" }
        ]
    },
    {
        id: 2,
        question: "How do you primarily approach money and wealth mapping?",
        options: [
            { text: "A tool I earn through logic, structure, and hard work.", type: "M" },
            { text: "An energy that flows to me effortlessly when I'm internally aligned.", type: "F" }
        ]
    },
    {
        id: 3,
        question: "When things aren't working out, you usually struggle more with...",
        options: [
            { text: "Overworking, burning out, and trying to force an outcome.", type: "M" },
            { text: "Procrastinating, detaching, and waiting for 'perfect' alignment.", type: "F" }
        ]
    },
    {
        id: 4,
        question: "How do you define a 'successful' timeline?",
        options: [
            { text: "Hitting hard metrics and concrete achievements by specific dates.", type: "M" },
            { text: "Achieving deep fulfillment, emotional resonance, and lifestyle impact.", type: "F" }
        ]
    }
];

export default function QuizFlow() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0); // 0-3 for questions, 4 for wait/lead form
    const [answers, setAnswers] = useState({});
    
    // Lead Form State
    const [form, setForm] = useState({ name: '', email: '', phone: '' });
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    useEffect(() => {
        gsap.fromTo('.quiz-anim',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', clearProps: 'all' }
        );
    }, [currentStep]);

    const handleOptionSelect = (type) => {
        setAnswers(prev => ({ ...prev, [currentStep]: type }));
        setTimeout(() => {
            setCurrentStep(prev => prev + 1);
        }, 400); // slight delay for feel
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        // Calculate result based on M vs F answers
        const counts = { M: 0, F: 0 };
        Object.values(answers).forEach(val => counts[val]++);
        
        let resultType = 'BALANCED';
        if (counts.M > 2) resultType = 'MASCULINE';
        if (counts.F > 2) resultType = 'FEMININE';

        // Save to local storage for Results page
        localStorage.setItem('duality_result', resultType);
        localStorage.setItem('duality_user', form.name);
        localStorage.setItem('duality_m_score', counts.M);
        localStorage.setItem('duality_f_score', counts.F);

        setIsAnalyzing(true);
        setTimeout(() => {
            navigate('/results');
        }, 3000);
    };

    // --- RENDER ANALYZING STATE ---
    if (isAnalyzing) {
        return (
            <main className="bg-background min-h-screen flex items-center justify-center p-6 quiz-anim relative overflow-hidden">
                <div className="text-center relative z-10 flex flex-col items-center">
                    <div className="w-32 h-32 mx-auto mb-8 relative">
                         <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-[spin_3s_linear_infinite]"></div>
                         <div className="absolute inset-2 border-l-2 border-primary rounded-full animate-[spin_1s_linear_infinite]"></div>
                         <div className="absolute inset-6 border border-primary/40 rounded-full animate-[spin_5s_linear_infinite_reverse]"></div>
                         <div className="absolute inset-0 flex items-center justify-center">
                             <div className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_15px_rgba(234,194,122,1)]"></div>
                         </div>
                    </div>
                    <h2 className="text-2xl md:text-4xl font-serif text-white uppercase tracking-widest mb-4">Analyzing Syntax...</h2>
                    <p className="text-primary font-mono uppercase tracking-widest text-xs animate-pulse">Calculating Core Alignment Mechanics</p>
                </div>
            </main>
        );
    }

    // --- RENDER LEAD CAPTURE ---
    if (currentStep >= questions.length) {
        return (
            <main className="bg-background min-h-screen flex items-center justify-center p-6 quiz-anim relative overflow-hidden">
                {/* Massive abstract rotating astrolabe behind the form */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] opacity-[0.02] pointer-events-none">
                    <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary stroke-[0.2] fill-none">
                         <circle cx="50" cy="50" r="45" className="origin-center animate-[spin_100s_linear_infinite]" strokeDasharray="10 5" />
                         <circle cx="50" cy="50" r="30" className="origin-center animate-[spin_80s_linear_infinite_reverse]" strokeDasharray="4 8" />
                         <polygon points="50,5 95,75 5,75" className="origin-center animate-[spin_120s_linear_infinite]" />
                    </svg>
                </div>

                <div className="max-w-[450px] w-full bg-background-darker/80 backdrop-blur-xl border border-primary/20 p-10 shadow-[0_0_50px_rgba(20,15,10,0.9)] relative z-10 group">
                    <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 transition-opacity duration-700 pointer-events-none"></div>

                    <div className="text-center relative z-10 mb-10">
                        <div className="w-16 h-16 mx-auto mb-6 relative">
                            <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
                            <div className="absolute inset-2 border border-primary/50 rounded-full animate-[spin_5s_linear_infinite_reverse]"></div>
                            <div className="absolute inset-0 flex items-center justify-center text-primary font-serif italic text-2xl">?</div>
                        </div>
                        <h2 className="text-3xl font-serif text-secondary uppercase tracking-widest mb-4">Diagnostic Processing</h2>
                        <p className="text-secondary/60 text-sm leading-relaxed">Enter your details below to finalize your assessment and unlock your personalized Duality logic.</p>
                    </div>

                    <form onSubmit={handleFormSubmit} className="relative z-10 space-y-6">
                        <div className="group/input">
                            <label className="block text-secondary/70 text-[10px] uppercase tracking-widest mb-2 font-mono group-focus-within/input:text-primary transition-colors">Full Name</label>
                            <input required type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} 
                                   className="w-full bg-background border-b border-primary/20 p-3 text-white focus:outline-none focus:border-primary transition-colors focus:bg-primary/5 font-sans" placeholder="e.g. Elena R." />
                        </div>
                        <div className="group/input">
                            <label className="block text-secondary/70 text-[10px] uppercase tracking-widest mb-2 font-mono group-focus-within/input:text-primary transition-colors">Email Address</label>
                            <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} 
                                   className="w-full bg-background border-b border-primary/20 p-3 text-white focus:outline-none focus:border-primary transition-colors focus:bg-primary/5 font-sans" placeholder="your@email.com" />
                        </div>
                        <div className="group/input">
                            <label className="block text-secondary/70 text-[10px] uppercase tracking-widest mb-2 font-mono group-focus-within/input:text-primary transition-colors">Phone Number</label>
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
            
            {/* Spinning decorative orbit behind questions */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03] pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary stroke-[0.3] fill-none" strokeLinecap="round">
                    <circle cx="50" cy="50" r="45" strokeDasharray="2 4" className="origin-center animate-[spin_40s_linear_infinite]" />
                    <line x1="5" y1="50" x2="95" y2="50" className="origin-center animate-[spin_60s_linear_infinite_reverse]" />
                    <line x1="50" y1="5" x2="50" y2="95" className="origin-center animate-[spin_60s_linear_infinite_reverse]" />
                </svg>
            </div>

            {/* Minimal top progress bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-background-darker z-20">
                <div className="h-full bg-primary transition-all duration-500 shadow-[0_0_10px_rgba(234,194,122,0.5)]" style={{ width: `${progressPercent}%` }}></div>
            </div>

            <div className="w-full max-w-[900px] relative z-10 mt-10">
                <div className="mb-16 text-center flex flex-col items-center">
                    <span className="text-primary font-mono text-[10px] uppercase tracking-widest mb-8 block bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(234,194,122,0.1)]">
                        Question {currentStep + 1} of {questions.length}
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-secondary leading-[1.1] max-w-3xl px-4 drop-shadow-lg">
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
                                <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-colors">
                                    <span className="text-primary font-serif text-xl">{i === 0 ? 'A' : 'B'}</span>
                                </div>
                                <span className="text-secondary/90 text-base md:text-lg leading-relaxed font-sans block">{opt.text}</span>
                            </div>
                        </button>
                    ))}
                </div>

                {currentStep > 0 && (
                    <button onClick={() => setCurrentStep(prev => prev - 1)} className="mt-16 text-secondary/40 hover:text-primary transition-colors flex items-center gap-2 mx-auto text-xs uppercase tracking-widest font-mono">
                        <ArrowLeft className="w-4 h-4" /> Go Back
                    </button>
                )}
            </div>
        </main>
    );
}
