import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wraps words in span tags with overflow-hidden, and animates them up
 */
export const animateSplitText = (elementRef) => {
    if (!elementRef.current) return;

    const el = elementRef.current;
    const text = el.innerText;

    // Basic split string into words and wrap in spans
    const words = text.split(' ').map(word => {
        return `<span class="inline-block overflow-hidden"><span class="inline-block translate-y-full opacity-0 will-change-transform pb-1 pr-2 word-inner">${word}</span></span>`;
    });

    el.innerHTML = words.join('');

    const innerSpans = el.querySelectorAll('.word-inner');

    gsap.to(innerSpans, {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });
};

/**
 * Generic fade up for section containers
 */
export const animateSectionFadeUp = (elementRef) => {
    if (!elementRef.current) return;

    gsap.fromTo(elementRef.current,
        { y: 50, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: elementRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        }
    );
};
