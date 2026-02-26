import React, { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import { animateSplitText, animateSectionFadeUp } from '../utils/animations';

const CinematicCommercials = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);

    useEffect(() => {
        animateSectionFadeUp(sectionRef);
        animateSplitText(headerRef);
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 max-w-[1600px] mx-auto w-full">
            <div className="mb-16 text-center">
                <h2 ref={headerRef} className="text-4xl md:text-6xl font-display font-bold text-white mb-4">CINEMATIC COMMERCIALS</h2>
                <p className="text-white/60 text-lg max-w-xl mx-auto">High-end ads that feel like movies. Designed exactly for two screens.</p>
            </div>

            {/* Split layout exactly 2 video players */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {[1, 2].map((item) => (
                    <div key={item} className="group relative aspect-video bg-black overflow-hidden border border-white/10 flex items-center justify-center cursor-pointer shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                        <div className="absolute inset-0 bg-zinc-900 group-hover:scale-105 transition-transform duration-700" />

                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center z-10 group-hover:bg-white text-white group-hover:text-black transition-colors duration-300">
                            <Play className="w-6 h-6 ml-1" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CinematicCommercials;
