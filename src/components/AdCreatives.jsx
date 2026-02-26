import React, { useEffect, useRef } from 'react';
import { animateSplitText, animateSectionFadeUp } from '../utils/animations';

const AdCreatives = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);

    useEffect(() => {
        animateSectionFadeUp(sectionRef);
        animateSplitText(headerRef);
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 max-w-7xl mx-auto w-full">
            <div className="mb-16">
                <h2 ref={headerRef} className="text-4xl md:text-6xl font-display font-bold text-white mb-4">PERFORMANCE AD CREATIVES</h2>
                <p className="text-white/60 text-lg max-w-xl">Creatives that print money. We design ads that stop the scroll and force the click.</p>
            </div>

            {/* Brutalist 3-column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-white/10">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item} className="aspect-square bg-zinc-900 border-b border-r border-white/10 p-6 flex flex-col justify-between group hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer">
                        <div className="font-mono text-sm opacity-50 font-bold tracking-widest uppercase mb-4">Concept 00{item}</div>
                        <div className="flex-1 w-full bg-black/50 group-hover:bg-zinc-100 border border-white/5 group-hover:border-black/5 flex items-center justify-center">
                            <span className="font-display font-bold text-lg opacity-30 group-hover:opacity-100">AD VISUAL</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AdCreatives;
