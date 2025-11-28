import { useState, useEffect } from 'react';

const useScrollProgress = (ref) => {
    const [step, setStep] = useState(0);
    const [isTapped, setIsTapped] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (!ref.current) return;
            const { top } = ref.current.getBoundingClientRect();
            const vh = window.innerHeight;

            if (top < -vh * 1.8) setStep(2);
            else if (top < -vh * 0.8) setStep(1);
            else if (top <= 100) setStep(0);

            if (top <= 0 && top > -vh * 0.8) {
                if (top < -vh * 0.25) setIsTapped(true);
                else setIsTapped(false);
            } else {
                setIsTapped(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [ref]);

    return { step, isTapped };
};

export default useScrollProgress;
