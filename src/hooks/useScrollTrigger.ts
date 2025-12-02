import { useEffect, useState, useRef, RefObject } from 'react';

interface UseScrollTriggerOptions {
    /**
     * Element to track scroll on (defaults to window)
     */
    target?: RefObject<HTMLElement>;

    /**
     * Start offset in pixels or viewport units
     */
    start?: number;

    /**
     * End offset in pixels or viewport units
     */
    end?: number;

    /**
     * Use RAF for smoother updates
     */
    useRAF?: boolean;
}

/**
 * Custom hook for scroll-based animations with requestAnimationFrame optimization
 * Returns normalized progress value (0-1) based on scroll position
 * 
 * @param options - Scroll trigger configuration
 * @returns progress value between 0 and 1
 */
export const useScrollTrigger = (options: UseScrollTriggerOptions = {}) => {
    const {
        target,
        start = 0,
        end,
        useRAF = true,
    } = options;

    const [progress, setProgress] = useState(0);
    const rafId = useRef<number | undefined>(undefined);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const calculateProgress = () => {
            const scrollY = target?.current
                ? (target.current.scrollTop ?? 0)
                : window.scrollY;

            const viewportHeight = window.innerHeight;
            const maxScroll = end || viewportHeight * 1.2;

            const normalizedProgress = Math.min(
                Math.max((scrollY - start) / (maxScroll - start), 0),
                1
            );

            setProgress(normalizedProgress);
            lastScrollY.current = scrollY;
        };

        const handleScroll = () => {
            if (useRAF) {
                // Cancel previous RAF if it exists
                if (rafId.current) {
                    cancelAnimationFrame(rafId.current);
                }

                // Use RAF for smooth 60fps updates
                rafId.current = requestAnimationFrame(calculateProgress);
            } else {
                calculateProgress();
            }
        };

        // Initial calculation
        calculateProgress();

        // Store reference for cleanup
        const targetElement = target?.current;

        // Add passive listener for better performance
        if (targetElement) {
            targetElement.addEventListener('scroll', handleScroll, { passive: true });
        } else {
            window.addEventListener('scroll', handleScroll, { passive: true });
        }

        return () => {
            if (rafId.current) {
                cancelAnimationFrame(rafId.current);
            }

            if (targetElement) {
                targetElement.removeEventListener('scroll', handleScroll);
            } else {
                window.removeEventListener('scroll', handleScroll);
            }
        };
    }, [target, start, end, useRAF]);

    return progress;
};

export default useScrollTrigger;
