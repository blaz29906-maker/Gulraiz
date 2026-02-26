import React, { useEffect, useRef } from 'react';
import { animateSplitText, animateSectionFadeUp } from '../utils/animations';

const BrandIdentity = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);

    useEffect(() => {
        animateSectionFadeUp(sectionRef);
        animateSplitText(headerRef);
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 max-w-7xl mx-auto w-full">
            <div className="mb-16 text-center">
                <h2 ref={headerRef} className="text-4xl md:text-6xl font-display font-bold text-white mb-4">THE ECOSYSTEM</h2>
                <p className="text-white/60 text-lg max-w-2xl mx-auto">Complete brand identity across every touchpoint. Featuring the "T-Shirt Lawyer" package.</p>
            </div>

            {/* Bento Box CSS Grid for Brand Assets */}
            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 h-[800px]">
                {/* Large Hero Block (Span 2 cols, 2 rows) */}
                <div className="md:col-span-2 md:row-span-2 bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-black/20 z-10 p-8 flex flex-col justify-end">
                        <h3 className="text-white font-bold text-2xl">YouTube Banner</h3>
                    </div>
                </div>

                {/* Medium Block 1 */}
                <div className="md:col-span-2 md:row-span-1 bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden relative p-6">
                    <h3 className="text-white/80 font-bold mb-2">Profile Picture</h3>
                </div>

                {/* Medium Block 2 */}
                <div className="md:col-span-1 md:row-span-2 bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden relative p-6">
                    <h3 className="text-white/80 font-bold mb-2">Watermark</h3>
                </div>

                {/* Small Block 1 */}
                <div className="md:col-span-1 md:row-span-1 bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden relative p-6">
                    <h3 className="text-white/80 font-bold mb-2">Thumbnail A</h3>
                </div>

                {/* Small Block 2 */}
                <div className="md:col-span-1 md:row-span-1 bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden relative p-6">
                    <h3 className="text-white/80 font-bold mb-2">Thumbnail B</h3>
                </div>

                {/* Small Block 3 */}
                <div className="md:col-span-1 md:row-span-1 bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden relative p-6">
                    <h3 className="text-white/80 font-bold mb-2">Thumbnail C</h3>
                </div>
            </div>
        </section>
    );
};

export default BrandIdentity;
