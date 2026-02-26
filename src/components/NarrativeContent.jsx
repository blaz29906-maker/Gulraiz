import React, { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import gsap from 'gsap';
import { animateSplitText } from '../utils/animations';

const NarrativeContent = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);

    useEffect(() => {
        animateSplitText(headerRef);

        // Heaviest, most dramatic fade-in animation
        gsap.fromTo(sectionRef.current,
            { y: 100, opacity: 0, scale: 0.95 },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 2,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }, []);

    return (
        <section className="pt-32 pb-48 px-4 w-full relative">
            <div className="max-w-[1800px] mx-auto text-center mb-16 relative z-10">
                <h2 ref={headerRef} className="text-3xl md:text-5xl font-display font-bold text-white mb-6 uppercase tracking-widest">NARRATIVE & DOCUMENTARY</h2>
                <p className="text-white/50 text-xl max-w-3xl mx-auto italic font-serif">Emotional storytelling designed for absolute retention.</p>
            </div>

            <div ref={sectionRef} className="w-full max-w-[1800px] mx-auto aspect-video relative overflow-hidden bg-zinc-950 border border-white/5 shadow-[0_0_100px_rgba(0,0,0,1)] flex items-center justify-center group cursor-pointer">
                {/* Deep Vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.9)_100%)] z-10 pointer-events-none mix-blend-multiply" />

                {/* Video Placeholder */}
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-1000 z-0" />

                {/* Play Button */}
                <div className="z-20 w-24 h-24 rounded-full border border-white/30 bg-black/50 backdrop-blur-md flex items-center justify-center text-white scale-90 group-hover:scale-100 group-hover:border-gold/50 group-hover:text-gold transition-all duration-500">
                    <Play className="w-8 h-8 ml-2" />
                </div>
            </div>
        </section>
    );
};

export default NarrativeContent;
