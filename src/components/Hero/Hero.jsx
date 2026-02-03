import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";

const Hero3DElement = () => {
    return (
        <Canvas className="h-full w-full">
            <ambientLight intensity={1} />
            <directionalLight position={[2, 5, 2]} intensity={2} />
            <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
                <Sphere args={[1, 100, 200]} scale={2.4}>
                    <MeshDistortMaterial
                        color="#00f3ff" // Neon Blue
                        attach="material"
                        distort={0.5}
                        speed={2}
                        roughness={0.2}
                        metalness={0.8}
                    />
                </Sphere>
            </Float>
        </Canvas>
    );
};

const Hero = () => {
    const heroRef = useRef(null);
    const textRef = useRef(null);
    const subTextRef = useRef(null);
    const glitchRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        // Initial Fade In
        tl.fromTo(
            textRef.current,
            { opacity: 0, y: 50, skewY: 10 },
            { opacity: 1, y: 0, skewY: 0, duration: 1, ease: "power4.out" }
        )
            .fromTo(
                subTextRef.current,
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
                "-=0.5"
            );

        // Text Scramble Effect (Simulated)
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
        let interval = null;
        const originalText = "DHRUVIT";

        if (glitchRef.current) {
            let iteration = 0;
            interval = setInterval(() => {
                glitchRef.current.innerText = originalText
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) return originalText[index];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("");

                if (iteration >= originalText.length) {
                    clearInterval(interval);
                }

                iteration += 1 / 3;
            }, 30);
        }

        return () => clearInterval(interval);

    }, []);

    return (
        <section
            id="home"
            ref={heroRef}
            className="relative w-full h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background Ambience */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple opacity-20 blur-[150px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue opacity-20 blur-[150px] animate-pulse delay-1000"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
                <div className="flex flex-col md:flex-row items-center justify-between">

                    {/* Text Content */}
                    <div className="md:w-1/2 space-y-6 relative z-20">
                        <p
                            ref={subTextRef}
                            className="text-neon-green font-mono text-lg tracking-widest uppercase"
                        >
                            System Protocol: Online
                        </p>

                        <h1
                            ref={textRef}
                            className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-tight"
                        >
                            <span ref={glitchRef}>DHRUVIT</span> <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
                                SARVAIYA
                            </span>
                        </h1>

                        <p className="text-gray-400 text-xl max-w-lg">
                            Forging digital experiences with Next-Gen Tech. <br />
                            MCA Student & Full Stack Visionary.
                        </p>

                        <div className="pt-8 flex flex-col md:flex-row gap-4 justify-center md:justify-start">
                            <a href="#projects" className="px-8 py-4 bg-white text-black font-bold hover:bg-neon-blue hover:text-white transition-all duration-300 clip-path-slant">
                                VIEW PROJECTS
                            </a>
                            <a href="#contact" className="px-8 py-4 border border-white/20 text-white hover:border-neon-purple hover:bg-neon-purple/10 transition-all duration-300 backdrop-blur-sm">
                                CONTACT ME
                            </a>
                        </div>
                    </div>

                    {/* Visual / 3D Element */}
                    <div className="md:w-1/2 mt-12 md:mt-0 relative h-[600px] w-full flex items-center justify-center">
                        <Hero3DElement />
                    </div>

                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>
            </div>

        </section>
    );
};

export default Hero;
