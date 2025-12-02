import { useEffect, useRef, useState, RefObject } from 'react';

interface UseIntersectionObserverOptions {
    threshold?: number | number[];
    root?: Element | null;
    rootMargin?: string;
    freezeOnceVisible?: boolean;
}

interface UseIntersectionObserverReturn {
    ref: RefObject<HTMLDivElement | null>;
    isIntersecting: boolean;
    entry?: IntersectionObserverEntry;
}

/**
 * Custom hook for detecting when an element enters the viewport
 * Uses native IntersectionObserver API for better performance than scroll listeners
 * 
 * @param options - IntersectionObserver options
 * @returns ref to attach to element, isIntersecting boolean, and observer entry
 */
export const useIntersectionObserver = (
    options: UseIntersectionObserverOptions = {}
): UseIntersectionObserverReturn => {
    const {
        threshold = 0,
        root = null,
        rootMargin = '0px',
        freezeOnceVisible = false,
    } = options;

    const ref = useRef<HTMLDivElement | null>(null);
    const [entry, setEntry] = useState<IntersectionObserverEntry>();
    const [isIntersecting, setIsIntersecting] = useState(false);

    const frozen = freezeOnceVisible && isIntersecting;

    useEffect(() => {
        const element = ref.current;
        const hasIOSupport = !!window.IntersectionObserver;

        if (!hasIOSupport || frozen || !element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setEntry(entry);
                setIsIntersecting(entry.isIntersecting);
            },
            { threshold, root, rootMargin }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [threshold, root, rootMargin, frozen]);

    return { ref, isIntersecting, entry };
};

export default useIntersectionObserver;
