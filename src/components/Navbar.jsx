import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
    const navRef = useRef(null);

    useEffect(() => {
        // Morphs to frosted glass when scrolled past hero (or just 50px down)
        gsap.to(navRef.current, {
            backgroundColor: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            duration: 0.4,
            scrollTrigger: {
                trigger: 'body',
                start: 'top -50px',
                toggleActions: 'play none none reverse'
            }
        });
    }, []);

    return (
        <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 border-b border-transparent">
            <div className="max-w-[1800px] mx-auto px-6 h-20 flex items-center justify-between">
                <div className="font-display font-bold text-2xl tracking-tighter text-white cursor-pointer hover:text-gold transition-colors">
                    SHADOW STUDIO
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex gap-8 items-center text-sm font-medium text-white/70">
                    <a href="#work" className="hover:text-white transition-colors">Work</a>
                    <a href="#services" className="hover:text-white transition-colors">Services</a>
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                </div>

                <div className="flex items-center gap-4">
                    <button className="hidden md:block px-6 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]">
                        Book Strategy Call
                    </button>

                    {/* Mobile Menu Icon */}
                    <button className="md:hidden text-white hover:text-gold transition-colors p-2">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
