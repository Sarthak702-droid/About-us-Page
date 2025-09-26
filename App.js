import React, { useState, useEffect, useRef } from 'react';

// Custom Style Component
const AppStyles = () => (
    <style>{`
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f8fafc;
            color: #1e293b;
        }
        header.scrolled {
            background-color: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(12px);
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        header.scrolled .container {
            padding-top: 0.75rem;
            padding-bottom: 0.75rem;
        }
        .hero-bg-animated {
            animation: zoom-in-out 25s ease-in-out infinite;
        }
        @keyframes zoom-in-out {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        /* New Nav Link hover effect */
        nav a {
            position: relative;
        }
        nav a::after {
            content: '';
            position: absolute;
            width: 100%;
            transform: scaleX(0);
            height: 2px;
            bottom: -4px;
            left: 0;
            background-color: #059669;
            transform-origin: bottom right;
            transition: transform 0.25s ease-out;
        }
        nav a:hover::after {
            transform: scaleX(1);
            transform-origin: bottom left;
        }
        
        /* Better readability for Hero Text */
        .hero-text-shadow {
            text-shadow: 0px 2px 10px rgba(0, 0, 0, 0.5);
        }

        .section-divider {
            position: relative;
            background-color: white;
        }
        .wave-divider svg {
            position: relative;
            display: block;
            width: calc(100% + 1.3px);
            height: 120px;
        }
        .wave-divider .shape-fill {
            fill: #f8fafc;
        }
        .fade-in-element { opacity: 0; transition: opacity 0.7s ease-out, transform 0.7s ease-out; transform: translateY(20px); }
        .fade-in-element.is-visible { opacity: 1; transform: translateY(0); }
        .map-visual svg { transition: all 0.5s ease-in-out; }
        .map-visual #legacy-dots, .map-visual #cfr-polygons, .map-visual #satellite-layer, .map-visual #scheme-icons { opacity: 0; transition: opacity 0.6s ease-in-out; visibility: hidden; }
        .map-visual #legacy-dots.active, .map-visual #cfr-polygons.active, .map-visual #satellite-layer.active, .map-visual #scheme-icons.active { opacity: 1; visibility: visible; }
        .sticky-container { height: 100vh; }
        .step { min-height: 80vh; display: flex; align-items: center; padding: 1rem; border-radius: 1rem; transition: background-color 0.4s ease-in-out; }
        /* Active Step Highlight */
        .step.active {
             background-color: #f0fdf4; /* green-50 */
        }
        .step:last-child { margin-bottom: 50vh; }

        /* Enhanced Glassmorphism Card with 3D hover effect */
        .glass-card {
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            transform-style: preserve-3d;
        }
        .glass-card:hover {
             transform: perspective(1000px) rotateY(var(--rotateY, 0)) rotateX(var(--rotateX, 0)) scale3d(1.05, 1.05, 1.05);
             box-shadow: 0 15px 30px rgba(0,0,0,0.15);
        }

        .feature-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .feature-card:hover { transform: translateY(-10px); box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1); }
        
        /* Pulsing button animation */
        .btn-pulse {
             animation: pulse-animation 2s infinite;
        }
        @keyframes pulse-animation {
            0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7); }
            70% { box-shadow: 0 0 0 15px rgba(255, 255, 255, 0); }
            100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
        }

        /* Chatbot Styles */
        #chatbot-container { position: fixed; bottom: 2rem; right: 2rem; z-index: 1000; }
        #chatbot-toggler { background-image: linear-gradient(to right, #10b981, #059669); color: white; width: 4rem; height: 4rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 4px 8px rgba(0,0,0,0.2); transition: transform 0.2s; }
        #chatbot-toggler:hover { transform: scale(1.1); }
        #chat-window { position: fixed; bottom: 7rem; right: 2rem; width: 90%; max-width: 400px; height: 70vh; max-height: 600px; background-color: #f8fafc; border-radius: 1rem; box-shadow: 0 10px 25px rgba(0,0,0,0.2); display: flex; flex-direction: column; overflow: hidden; transform: scale(0.95) translateY(10px); opacity: 0; visibility: hidden; transition: all 0.3s ease-out; }
        #chat-window.open { transform: scale(1) translateY(0); opacity: 1; visibility: visible; }
        #chat-header { background-image: linear-gradient(to right, #10b981, #065f46); }
        .chat-message { padding: 0.75rem 1rem; border-radius: 1.25rem; max-width: 80%; word-wrap: break-word; line-height: 1.5; }
        .user-message { background-image: linear-gradient(to right, #10b981, #059669); color: white; align-self: flex-end; border-bottom-right-radius: 0.25rem; }
        .bot-message { background-color: #ffffff; color: #1e293b; align-self: flex-start; border-bottom-left-radius: 0.25rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        .typing-indicator span { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: #64748b; animation: bounce 1s infinite; }
        .typing-indicator span:nth-child(2) { animation-delay: 0.1s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.2s; }
        @keyframes bounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-6px); } }
    `}</style>
);

// Custom hook for Intersection Observer
const useIntersectionObserver = (options) => {
    const [entries, setEntries] = useState([]);
    const observer = useRef(null);

    useEffect(() => {
        observer.current = new IntersectionObserver((observedEntries) => {
            setEntries(observedEntries);
        }, options);

        return () => {
            if (observer.current) {
                observer.current.disconnect();
            }
        };
    }, [options]);

    return [observer, entries];
};

// Components
const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header id="main-header" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container mx-auto px-6 py-4 flex justify-between items-center transition-all duration-300">
                <div className="text-2xl font-bold text-emerald-700">Vanmitra</div>
                <nav className="hidden md:flex space-x-8 items-center">
                    <a href="#vision" className="text-slate-600 hover:text-emerald-600 transition-colors">Our Vision</a>
                    <a href="#challenge" className="text-slate-600 hover:text-emerald-600 transition-colors">The Challenge</a>
                    <a href="#solution" className="text-slate-600 hover:text-emerald-600 transition-colors">Our Solution</a>
                    <a href="#features" className="text-slate-600 hover:text-emerald-600 transition-colors">Features</a>
                    <a href="login.html" className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-all shadow">Login / Get Involved</a>
                </nav>
                <button className="md:hidden text-slate-700">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>
            </div>
        </header>
    );
};

const HeroSection = () => (
    <section className="min-h-screen flex items-center bg-cover bg-center overflow-hidden" >
         <div className="absolute inset-0 bg-black/60 z-10"></div>
         <div className="hero-bg-animated absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://placehold.co/1920x1080/22c55e/ffffff?text=Forest+Community&font=inter')"}}></div>
        <div className="container mx-auto px-6 text-white text-center z-20">
            <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-4 hero-text-shadow">Mapping Justice</h1>
            <p className="text-lg md:text-2xl font-light max-w-4xl mx-auto hero-text-shadow">Empowering India's forest communities by bridging legacy rights, satellite data, and government schemes.</p>
            <a href="#vision" className="mt-8 inline-block bg-white text-emerald-700 font-bold px-8 py-4 rounded-lg text-lg hover:bg-emerald-50 transform hover:scale-105 transition-all shadow-lg">Learn More</a>
        </div>
    </section>
);

const VisionSection = () => (
    <section id="vision" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 text-center">
             <h2 className="text-4xl md:text-5xl font-bold text-slate-800">Our Vision: A Future of Integrated Empowerment</h2>
             <p className="mt-6 text-lg text-slate-600 max-w-4xl mx-auto">We envision a self-reliant India where every forest-dwelling community has secure tenure over their land and resources. By making rights visible, verifiable, and actionable, we unlock pathways to economic prosperity, ecological security, and lasting dignity.</p>
        </div>
    </section>
);

const SectionDivider = () => (
    <div className="section-divider wave-divider">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
    </div>
);

const FadeInWrapper = ({ children, use3d = false }) => {
    const ref = useRef();
    const [observer, entries] = useIntersectionObserver({ threshold: 0.1 });

    useEffect(() => {
        const currentRef = ref.current;
        if (currentRef) {
            observer.current.observe(currentRef);
        }
        return () => {
            if (currentRef) {
                observer.current.unobserve(currentRef);
            }
        };
    }, [ref, observer]);

    useEffect(() => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, [entries]);

    const handleMouseMove = (e) => {
        if (!use3d) return;
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        const rotateX = -10 * ((y - height / 2) / height);
        const rotateY = 10 * ((x - width / 2) / width);
        e.currentTarget.style.setProperty('--rotateX', `${rotateX}deg`);
        e.currentTarget.style.setProperty('--rotateY', `${rotateY}deg`);
    };

    const handleMouseLeave = (e) => {
        if (!use3d) return;
        e.currentTarget.style.setProperty('--rotateX', '0deg');
        e.currentTarget.style.setProperty('--rotateY', '0deg');
    };

    return <div ref={ref} className="fade-in-element" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>{children}</div>;
};

const ChallengeSection = () => (
    <section id="challenge" className="py-20 md:py-32 bg-slate-50">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-800">The Disconnected Data Dilemma</h2>
                <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">The Forest Rights Act of 2006 was a landmark law, but its promise is trapped. For millions, their rights remain on paper, invisible to the systems designed to support them.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <FadeInWrapper use3d={true}>
                    <div className="glass-card p-8 rounded-xl shadow-lg h-full">
                        <div className="flex items-center justify-center h-16 w-16 bg-emerald-100 rounded-full mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg></div>
                        <h3 className="text-xl font-bold mb-3">Scattered Records</h3>
                        <p className="text-slate-600">Decades of IFR, CR, and CFR records are physical and siloed, making verification a monumental task.</p>
                    </div>
                </FadeInWrapper>
                 <FadeInWrapper use3d={true}>
                    <div className="glass-card p-8 rounded-xl shadow-lg h-full">
                        <div className="flex items-center justify-center h-16 w-16 bg-emerald-100 rounded-full mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></div>
                        <h3 className="text-xl font-bold mb-3">No Visual Clarity</h3>
                        <p className="text-slate-600">The lack of a centralized 'FRA Atlas' hinders effective planning, monitoring, and transparency.</p>
                    </div>
                </FadeInWrapper>
                <FadeInWrapper use3d={true}>
                    <div className="glass-card p-8 rounded-xl shadow-lg h-full">
                        <div className="flex items-center justify-center h-16 w-16 bg-emerald-100 rounded-full mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="M12 1.5a10.5 10.5 0 0 0-10.4 11.2c.4 5.8 4.6 10.3 10.4 10.3s10-4.5 10.4-10.3A10.5 10.5 0 0 0 12 1.5Z"></path><path d="M22 12c-4.4 0-8-3.6-8-8"></path><path d="M2 12c4.4 0 8-3.6 8-8"></path></svg></div>
                        <h3 className="text-xl font-bold mb-3">Untapped Technology</h3>
                        <p className="text-slate-600">Powerful satellite data that can map assets like land and water bodies is not integrated with FRA data.</p>
                    </div>
                </FadeInWrapper>
                 <FadeInWrapper use3d={true}>
                    <div className="glass-card p-8 rounded-xl shadow-lg h-full">
                        <div className="flex items-center justify-center h-16 w-16 bg-emerald-100 rounded-full mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></div>
                        <h3 className="text-xl font-bold mb-3">Missed Opportunities</h3>
                        <p className="text-slate-600">Decision-makers cannot effectively layer benefits from schemes like PM-KISAN or MGNREGA.</p>
                    </div>
                </FadeInWrapper>
            </div>
        </div>
    </section>
);

const SolutionSection = () => {
    const [activeStep, setActiveStep] = useState('step1');
    const stepRefs = {
        step1: useRef(), step2: useRef(), step3: useRef(), step4: useRef()
    };
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveStep(entry.target.id);
                    }
                });
            },
            { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
        );

        const currentRefs = Object.values(stepRefs).map(ref => ref.current).filter(Boolean);
        currentRefs.forEach(ref => observer.observe(ref));

        return () => {
            currentRefs.forEach(ref => observer.unobserve(ref));
        };
    }, []);

    const isActive = (part) => {
        const states = {
            step1: ['legacy-dots'],
            step2: ['legacy-dots', 'cfr-polygons'],
            step3: ['legacy-dots', 'cfr-polygons', 'satellite-layer'],
            step4: ['legacy-dots', 'cfr-polygons', 'satellite-layer', 'scheme-icons']
        };
        return states[activeStep]?.includes(part) ? 'active' : '';
    };

    return (
        <section id="solution" className="py-20 md:py-32 bg-white">
             <div className="container mx-auto px-6 text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-800">Our Solution: The Vanmitra Platform</h2>
                <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">We are closing the gaps with an integrated platform built on three pillars, creating a powerful Decision Support System (DSS).</p>
            </div>
            <div className="container mx-auto px-6 lg:flex lg:items-start lg:gap-16">
                <div className="lg:w-1/2 lg:sticky top-0 pt-20">
                    <div className="map-visual rounded-2xl bg-slate-50 shadow-2xl border border-slate-200 p-4 sticky-container flex items-center justify-center">
                        <svg viewBox="0 0 400 400" className="w-full h-auto max-w-lg">
                            <g id="base-map" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2"><path d="M50 50 L150 40 L250 80 L350 60 L360 180 L280 220 L320 350 L180 360 L80 300 L40 150 Z" /></g>
                            <defs><pattern id="satellite-texture" patternUnits="userSpaceOnUse" width="100" height="100"><image href="https://placehold.co/100x100/166534/a7f3d0?text=+" x="0" y="0" width="100" height="100" /></pattern></defs>
                            <g id="satellite-layer" className={isActive('satellite-layer')}><path d="M50 50 L150 40 L250 80 L350 60 L360 180 L280 220 L320 350 L180 360 L80 300 L40 150 Z" fill="url(#satellite-texture)" opacity="0.8"/></g>
                            <g id="cfr-polygons" stroke="#059669" strokeWidth="1.5" fillOpacity="0.3" fill="#10b981" className={isActive('cfr-polygons')}><path d="M60 100 L120 90 L150 150 L80 160 Z" /><path d="M200 120 L280 110 L300 190 L220 200 Z" /><path d="M150 250 L250 260 L240 330 L160 320 Z" /></g>
                            <g id="legacy-dots" fill="#f59e0b" className={isActive('legacy-dots')}><circle cx="80" cy="70" r="4"></circle><circle cx="180" cy="90" r="4"></circle><circle cx="300" cy="80" r="4"></circle><circle cx="100" cy="200" r="4"></circle><circle cx="250" cy="150" r="4"></circle><circle cx="150" cy="300" r="4"></circle><circle cx="280" cy="300" r="4"></circle><circle cx="330" cy="150" r="4"></circle></g>
                            <g id="scheme-icons" className={isActive('scheme-icons')}><text x="90" y="130" fontSize="24" fill="#0284c7">🌾</text><text x="230" y="160" fontSize="24" fill="#7c3aed">🔨</text><text x="180" y="290" fontSize="24" fill="#0e7490">💧</text></g>
                        </svg>
                    </div>
                </div>
                <div className="lg:w-1/2 mt-16 lg:mt-0">
                    <div id="step1" ref={stepRefs.step1} className={`step ${activeStep === 'step1' ? 'active' : ''}`}><div><span className="text-emerald-500 font-bold">STEP 1</span><h3 className="text-3xl font-bold mt-2 mb-4">Unifying the Past</h3><p className="text-lg text-slate-600">We digitize and geo-reference fragmented legacy records of IFR, CR, and CFR claims, transforming paper trails into a robust, verifiable digital foundation.</p></div></div>
                    <div id="step2" ref={stepRefs.step2} className={`step ${activeStep === 'step2' ? 'active' : ''}`}><div><span className="text-emerald-500 font-bold">STEP 2</span><h3 className="text-3xl font-bold mt-2 mb-4">The Living FRA Atlas</h3><p className="text-lg text-slate-600">These digitized records populate a dynamic, real-time visual repository, providing an unprecedented, clear view of recognized forest rights.</p></div></div>
                    <div id="step3" ref={stepRefs.step3} className={`step ${activeStep === 'step3' ? 'active' : ''}`}><div><span className="text-emerald-500 font-bold">STEP 3</span><h3 className="text-3xl font-bold mt-2 mb-4">Insights from the Sky</h3><p className="text-lg text-slate-600">We integrate high-resolution satellite imagery to map real-world assets, providing crucial data on land use, crop types, and access to resources.</p></div></div>
                    <div id="step4" ref={stepRefs.step4} className={`step ${activeStep === 'step4' ? 'active' : ''}`}><div><span className="text-emerald-500 font-bold">STEP 4</span><h3 className="text-3xl font-bold mt-2 mb-4">The Decision Support Engine</h3><p className="text-lg text-slate-600">Our DSS layers Central Sector Scheme data onto the FRA Atlas, automatically identifying eligible beneficiaries and ensuring benefits reach the right families.</p></div></div>
                </div>
            </div>
        </section>
    );
};

const FeaturesSection = () => (
    <section id="features" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-800">Core Features of the Vanmitra Platform</h2>
                <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">A purpose-built suite of tools designed for clarity, efficiency, and impact.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="feature-card bg-slate-50 p-8 rounded-xl border border-slate-200 text-center">
                    <div className="flex items-center justify-center h-20 w-20 bg-emerald-100 rounded-full mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="M12 11v8M12 3v2M21 12h-8M11 12H3M18.36 18.36 17 17M12 21a9 9 0 1 1 6.36-2.64"></path></svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Data Integration Hub</h3>
                    <p className="text-slate-600">Seamlessly unifies legacy records, satellite imagery, and government scheme data into one accessible repository.</p>
                </div>
                <div className="feature-card bg-slate-50 p-8 rounded-xl border border-slate-200 text-center">
                    <div className="flex items-center justify-center h-20 w-20 bg-emerald-100 rounded-full mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon><line x1="12" y1="22" x2="12" y2="12"></line><polyline points="22 8.5 12 12 2 8.5"></polyline><line x1="17" y1="5.5" x2="7" y2="11.5"></line></svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Geospatial Analytics</h3>
                    <p className="text-slate-600">Utilizes advanced mapping and satellite data analysis to verify claims, monitor land use, and identify resources.</p>
                </div>
                <div className="feature-card bg-slate-50 p-8 rounded-xl border border-slate-200 text-center">
                    <div className="flex items-center justify-center h-20 w-20 bg-emerald-100 rounded-full mx-auto mb-6">
                       <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Decision Support System</h3>
                    <p className="text-slate-600">An intelligent engine that automatically flags eligible beneficiaries for government schemes, ensuring targeted delivery.</p>
                </div>
            </div>
        </div>
    </section>
);

const GetInvolvedSection = () => (
    <section id="get-involved" className="py-20 md:py-32 bg-emerald-700 text-white">
        <div className="container mx-auto px-6 text-center">
             <h2 className="text-4xl md:text-5xl font-bold">Help Shape the Future of Forest Rights</h2>
             <p className="mt-4 text-lg text-emerald-100 max-w-3xl mx-auto">Vanmitra is currently a Minimum Viable Product (MVP), representing the first step towards our larger vision. We are actively seeking pilot communities, government agencies, and technology partners to collaborate with us. Your involvement and feedback are crucial for refining this platform and ensuring it meets the real-world needs of forest communities.</p>
             <div className="mt-12">
                <a href="login.html" className="inline-block bg-white text-emerald-700 font-bold px-8 py-4 rounded-lg text-lg hover:bg-emerald-50 transform hover:scale-105 transition-all shadow-lg btn-pulse">Access the Pilot Platform</a>
             </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="bg-slate-800 text-slate-300 py-12">
        <div className="container mx-auto px-6 text-center">
            <p>&copy; 2025 Vanmitra. All Rights Reserved.</p>
            <div className="mt-4 space-x-6">
                <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#get-involved" className="hover:text-white transition-colors">Contact</a>
            </div>
        </div>
    </footer>
);

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [language, setLanguage] = useState('English');
    const [messages, setMessages] = useState([{ sender: 'bot', text: 'Hello! How can I help you today?' }]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatHistory = useRef([]);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const callGeminiAPI = async (userQuery) => {
        const apiKey = ""; // API key will be handled by the environment
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
        const systemPrompt = `You are a helpful and polite support assistant for 'Vanmitra', a project that helps forest-dwelling communities in India secure their land rights using technology. Your role is to answer questions about the project, the Forest Rights Act (FRA), and how people can get involved. You MUST respond ONLY in the ${language} language. Keep your answers concise, respectful, and clear.`;
        
        chatHistory.current.push({ role: "user", parts: [{ text: userQuery }] });

        const payload = {
            contents: chatHistory.current,
            systemInstruction: { parts: [{ text: systemPrompt }] },
        };

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error(`API request failed with status ${response.status}`);
            const result = await response.json();
            const candidate = result.candidates?.[0];

            if (candidate && candidate.content?.parts?.[0]?.text) {
                const botResponse = candidate.content.parts[0].text;
                chatHistory.current.push({ role: "model", parts: [{ text: botResponse }] });
                return botResponse;
            } else {
                return "I'm sorry, I couldn't generate a response. Please try rephrasing your question.";
            }
        } catch (error) {
            console.error("Gemini API Error:", error);
            return 'Sorry, I am having trouble connecting. Please try again later.';
        }
    };

    const handleSendMessage = async () => {
        const messageText = inputValue.trim();
        if (!messageText) return;

        setMessages(prev => [...prev, { sender: 'user', text: messageText }]);
        setInputValue('');
        setIsTyping(true);
        
        const botResponse = await callGeminiAPI(messageText);
        
        setIsTyping(false);
        setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    };

    return (
        <div id="chatbot-container">
            <div id="chat-window" className={isOpen ? 'open' : ''}>
                <div id="chat-header" className="p-4 border-b text-white flex justify-between items-center">
                    <div>
                        <h3 className="font-bold text-lg">Support Chat</h3>
                        <select value={language} onChange={e => setLanguage(e.target.value)} className="bg-transparent text-white text-sm rounded mt-1 p-1 focus:outline-none border border-white/50">
                            <option value="English" className="text-black">English</option>
                            <option value="Hindi" className="text-black">हिन्दी (Hindi)</option>
                            <option value="Odia" className="text-black">ଓଡ଼ିଆ (Odia)</option>
                        </select>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="text-white text-2xl leading-none">&times;</button>
                </div>
                <div id="chat-messages" className="flex-1 p-4 space-y-4 overflow-y-auto flex flex-col">
                    {messages.map((msg, index) => (
                        <div key={index} className={`chat-message ${msg.sender === 'user' ? 'user-message' : 'bot-message'}`}>
                            {msg.text}
                        </div>
                    ))}
                    {isTyping && (
                        <div className="bot-message chat-message typing-indicator">
                            <span></span><span></span><span></span>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                <div className="p-4 border-t bg-slate-50">
                     <div className="flex items-center bg-white border border-slate-300 rounded-full px-2">
                        <input
                            type="text"
                            id="chat-input"
                            placeholder="Type or ask..."
                            className="flex-1 px-3 py-2 border-none focus:ring-0 bg-transparent"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <button className="text-slate-500 hover:text-emerald-600 p-2"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg></button>
                        <button className="text-slate-500 hover:text-emerald-600 p-2"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg></button>
                        <button className="text-slate-500 hover:text-emerald-600 p-2"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line></svg></button>
                        <button id="send-btn" onClick={handleSendMessage} className="bg-emerald-600 text-white rounded-full w-9 h-9 flex items-center justify-center flex-shrink-0 ml-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                        </button>
                    </div>
                </div>
            </div>
            <button id="chatbot-toggler" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                )}
            </button>
        </div>
    );
};


export default function App() {
  return (
    <>
      <AppStyles />
      <div className="overflow-x-hidden">
        <Header />
        <main>
          <HeroSection />
          <VisionSection />
          <SectionDivider />
          <ChallengeSection />
          <SolutionSection />
          <FeaturesSection />
          <GetInvolvedSection />
        </main>
        <Footer />
        <Chatbot />  
      </div>
    </>
  );
}