import React, { useEffect, useRef, useState } from 'react';

/**
 * AnimatedSection - A reusable component for scroll-triggered animations
 * Features fade-in and slide-up effects when elements enter viewport
 */
const AnimatedSection = ({
    children,
    className = '',
    delay = 0,
    stagger = 100,
    threshold = 0.1
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, [threshold]);

    return (
        <div
            ref={sectionRef}
            className={`transition-all duration-1000 ease-out ${className} ${isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
            style={{
                transitionDelay: `${delay}ms`
            }}
        >
            {children}
        </div>
    );
};

export default AnimatedSection;
