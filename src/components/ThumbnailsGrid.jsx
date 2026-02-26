import React, { useEffect, useRef } from 'react';
import { animateSplitText, animateSectionFadeUp } from '../utils/animations';

const ThumbnailsGrid = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);

    useEffect(() => {
        animateSectionFadeUp(sectionRef);
        animateSplitText(headerRef);
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 max-w-7xl mx-auto w-full">
            <div className="mb-16 text-right flex flex-col items-end">
                <h2 ref={headerRef} className="text-4xl md:text-6xl font-display font-bold text-white mb-4 inline-block text-right">CLICK-OBSESSED PACKAGING</h2>
                <p className="text-white/60 text-lg max-w-xl ml-auto">Thumbnails designed with psychological triggers to maximize CTR from the first impression.</p>
            </div>

            {/* 2x2 grid for 16:9 thumbnails */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="group relative aspect-video bg-zinc-900 overflow-hidden cursor-pointer border border-white/5">
                        <div className="absolute inset-0 bg-zinc-800" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:opacity-0 transition-opacity duration-500 z-10" />
                        <div className="absolute bottom-6 left-6 z-20 group-hover:opacity-0 transition-opacity duration-300">
                            <div className="text-white font-bold text-xl">Thumbnail Concept {item}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ThumbnailsGrid;
