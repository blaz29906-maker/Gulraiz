import React, { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
    const headlineRef = useRef(null);
    const badgeRef = useRef(null);
    const ctaRef = useRef(null);

    useEffect(() => {
        // GSAP staggered fade-up load sequence
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(badgeRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1 })
            .fromTo(
                headlineRef.current.children,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.1 },
                "-=0.6"
            )
            .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.4");
    }, []);

    return (
        <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Background Video Placeholder */}
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-black/70">
                <video
                    className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-40"
                    autoPlay
                    muted
                    loop
                    playsInline
                >
                    {/* Replace src with your cinematic video URL */}
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-digital-technology-background-loop-21894-large.mp4" type="video/mp4" />
                </video>
                {/* Grain overlay is handled globally in App.jsx */}
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mt-16">

                {/* Badge */}
                <div
                    ref={badgeRef}
                    className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8 opacity-0"
                >
                    <span className="w-2 h-2 rounded-full bg-gold animate-pulse shadow-[0_0_10px_#F5A623]"></span>
                    <span className="text-xs uppercase tracking-widest text-white/90 font-medium tracking-tight">30M+ Organic Views</span>
                </div>

                {/* Headline */}
                <h1
                    ref={headlineRef}
                    className="text-[clamp(2.5rem,8vw,6.5rem)] font-display uppercase font-bold leading-[0.9] tracking-tight text-white mb-10 [text-shadow:_0_0_80px_rgba(255,255,255,0.2)]"
                >
                    <div className="overflow-hidden inline-block"><span className="block">WE ENGINEER</span></div><br />
                    <div className="overflow-hidden inline-block"><span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">VIRAL ATTENTION</span></div><br />
                    <div className="overflow-hidden inline-block"><span className="block">& CONVERSIONS.</span></div>
                </h1>

                {/* CTAs */}
                <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 opacity-0">
                    <button className="px-8 py-4 bg-white text-black font-semibold rounded-none hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group">
                        Book Strategy Call
                        <Play className="w-4 h-4 fill-black group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-8 py-4 border border-white/20 text-white font-semibold rounded-none hover:bg-white/5 transition-colors">
                        View Case Studies
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
