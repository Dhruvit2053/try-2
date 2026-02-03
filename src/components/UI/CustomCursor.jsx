import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useTheme } from "../../context/ThemeContext";

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);
    const [hovered, setHovered] = useState(false);
    const { theme } = useTheme();

    useEffect(() => {
        const moveCursor = (e) => {
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
            });
            gsap.to(followerRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3,
                ease: "power2.out",
            });
        };

        const handleHover = () => setHovered(true);
        const handleUnhover = () => setHovered(false);

        document.addEventListener("mousemove", moveCursor);

        // Add event listeners to all interactive elements
        const interactiveElements = document.querySelectorAll("a, button, input, [data-hover]");
        interactiveElements.forEach((el) => {
            el.addEventListener("mouseenter", handleHover);
            el.addEventListener("mouseleave", handleUnhover);
        });

        return () => {
            document.removeEventListener("mousemove", moveCursor);
            interactiveElements.forEach((el) => {
                el.removeEventListener("mouseenter", handleHover);
                el.removeEventListener("mouseleave", handleUnhover);
            });
        };
    }, []); // Re-run if DOM changes significantly (might need MutationObserver for dynamic content)

    // Dynamic colors based on theme
    const cursorColor = theme === 'cyber' ? 'bg-neon-blue' : theme === 'minimal' ? 'bg-black' : 'bg-blue-600';
    const followerBorder = theme === 'cyber' ? 'border-neon-purple' : 'border-gray-500';

    return (
        <>
            <div
                ref={cursorRef}
                className={`fixed top-0 left-0 w-3 h-3 ${cursorColor} rounded-full pointer-events-none z-[9999] mix-blend-difference transform -translate-x-1/2 -translate-y-1/2`}
            />
            <div
                ref={followerRef}
                className={`fixed top-0 left-0 w-8 h-8 border ${followerBorder} rounded-full pointer-events-none z-[9998] transition-transform duration-300 ease-out transform -translate-x-1/2 -translate-y-1/2 ${hovered ? "scale-150 bg-white/10 backdrop-blur-sm" : "scale-100"
                    }`}
            />
        </>
    );
};

export default CustomCursor;
