import React, { useEffect, useRef } from 'react';

const DigitalCursor = () => {
    const cursorRef = useRef(null);
    const mousePos = useRef({ x: -200, y: -200 });
    const cursorPos = useRef({ x: -200, y: -200 });

    useEffect(() => {
        const onMouseMove = (e) => { mousePos.current = { x: e.clientX, y: e.clientY }; };
        window.addEventListener("mousemove", onMouseMove);

        let animationFrame;
        const loop = () => {
            const dx = mousePos.current.x - cursorPos.current.x;
            const dy = mousePos.current.y - cursorPos.current.y;
            cursorPos.current.x += dx * 0.12;
            cursorPos.current.y += dy * 0.12;

            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate3d(${cursorPos.current.x - 200}px, ${cursorPos.current.y - 200}px, 0)`;
            }
            animationFrame = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            cancelAnimationFrame(animationFrame);
        };
    }, []);

    // HIDDEN ON MOBILE (hidden md:block)
    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-[50] hidden md:block mix-blend-color-dodge will-change-transform"
            style={{
                background: "radial-gradient(circle, rgba(34, 211, 238, 0.15) 0%, rgba(59, 130, 246, 0.05) 40%, transparent 70%)",
                filter: "blur(20px)",
            }}
        />
    );
};

export default DigitalCursor;
