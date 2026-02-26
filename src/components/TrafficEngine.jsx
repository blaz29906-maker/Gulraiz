import React, { useEffect, useRef } from 'react';
import { animateSplitText, animateSectionFadeUp } from '../utils/animations';

const TrafficEngine = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);

    useEffect(() => {
        animateSectionFadeUp(sectionRef);
        animateSplitText(headerRef);
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 max-w-7xl mx-auto w-full">
            <div className="mb-16">
                <h2 ref={headerRef} className="text-4xl md:text-6xl font-display font-bold text-white mb-4">THE TRAFFIC ENGINE</h2>
                <p className="text-white/60 text-lg max-w-xl">Viral short-form editing designed to manipulate algorithmic reach and retain absolute human attention.</p>
            </div>

            {/* Mobile-first 3-column CSS Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((item) => (
                    <div key={item} className="group relative aspect-[9/16] bg-zinc-900 overflow-hidden cursor-pointer border border-white/10 hover:border-gold/50 transition-colors duration-500">
                        <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 z-10 transition-colors duration-500" />
                        <div className="absolute bottom-6 left-6 z-20">
                            <div className="text-white font-bold text-xl mb-1">Viral Short {item}</div>
                            <div className="text-gold font-medium text-sm">2.4M Views</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrafficEngine;
