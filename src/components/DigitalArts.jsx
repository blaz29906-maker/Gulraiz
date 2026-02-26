import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animateSplitText } from '../utils/animations';

const DigitalArts = () => {
    const containerRef = useRef(null);
    const scrollRef = useRef(null);
    const headerRef = useRef(null);

    useEffect(() => {
        animateSplitText(headerRef);

        let ctx = gsap.context(() => {
            // Horizontal scroll pinning
            const scrollWidth = scrollRef.current.scrollWidth;
            const amountToScroll = scrollWidth - window.innerWidth + 48; // padding

            gsap.to(scrollRef.current, {
                x: -amountToScroll,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    start: "center center",
                    end: () => "+=" + amountToScroll,
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 w-full h-screen flex flex-col justify-center bg-black overflow-hidden relative">
            <div className="px-6 max-w-7xl mx-auto w-full mb-12 flex-shrink-0">
                <h2 ref={headerRef} className="text-4xl md:text-6xl font-display font-bold text-white mb-4">DIGITAL ARTS & GAME ASSETS</h2>
                <p className="text-white/60 text-lg max-w-xl">Intricate, high-fidelity card designs that command premium value.</p>
            </div>

            <div className="w-full flex-1 relative">
                <div ref={scrollRef} className="absolute left-6 md:left-[calc((100vw-1280px)/2+24px)] flex gap-8 w-max pr-32 pb-8">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <div
                            key={item}
                            className="w-[320px] h-[480px] shrink-0 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center cursor-pointer transition-transform duration-300 hover:rotate-2 hover:scale-105 hover:border-gold/30 hover:shadow-[0_0_30px_rgba(245,166,35,0.15)] group relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
                            <div className="absolute inset-0 opacity-20 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(245,166,35,0.2)_0%,transparent_70%)]" />
                            <span className="text-white/30 font-display z-20 group-hover:text-white transition-colors duration-300">Card Asset {item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DigitalArts;
