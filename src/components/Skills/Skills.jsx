import { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, Stars, Billboard } from "@react-three/drei";
import * as random from "maath/random";
import { motion } from "framer-motion";
import * as THREE from 'three';

const skills = [
    "React", "Node.js", "Three.js", "Next.js",
    "JavaScript", "TypeScript", "TailwindCSS", "Framer Motion",
    "MongoDB", "SQL", "Python", "Git",
    "Docker", "AWS", "GSAP", "Vite"
];

const Word = ({ children, ...props }) => {
    const color = new THREE.Color();
    const fontProps = { fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false };
    const ref = useRef();
    const [hovered, setHovered] = useState(false);

    const over = (e) => (e.stopPropagation(), setHovered(true));
    const out = () => setHovered(false);

    useEffect(() => {
        if (hovered) document.body.style.cursor = 'pointer';
        return () => (document.body.style.cursor = 'auto');
    }, [hovered]);

    useFrame(({ camera }) => {
        // Make text always face the camera
        ref.current.quaternion.copy(camera.quaternion);
        // Color transition
        ref.current.material.color.lerp(color.set(hovered ? '#00f3ff' : 'white'), 0.1);
    });

    return (
        <Text ref={ref} onPointerOver={over} onPointerOut={out} {...props} {...fontProps}>
            {children}
        </Text>
    );
};

const Cloud = ({ count = 4, radius = 20 }) => {
    // Create a stable array of words with positions
    const words = useMemo(() => {
        const temp = [];
        // Use spherical coordinates to distribute words
        const phiSpan = Math.PI * (3 - Math.sqrt(5)); // Golden angle

        for (let i = 0; i < skills.length; i++) {
            const y = 1 - (i / (skills.length - 1)) * 2; // y goes from 1 to -1
            const radiusAtY = Math.sqrt(1 - y * y); // radius at y
            const theta = phiSpan * i; // golden angle increment

            const x = Math.cos(theta) * radiusAtY;
            const z = Math.sin(theta) * radiusAtY;

            temp.push([new THREE.Vector3(x * radius, y * radius, z * radius), skills[i]]);
        }
        return temp;
    }, [radius]);

    return words.map(([pos, word], index) => <Word key={index} position={pos} children={word} />);
};

const Scene = () => {
    const groupRef = useRef();

    useFrame((state, delta) => {
        // Continuous rotation
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.1;
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            <Cloud radius={10} />
        </group>
    );
};

// Need THREE for Vector3 and Color - importing it from three directly is safest


const Skills = () => {
    return (
        <section id="skills" className="min-h-screen relative flex items-center justify-center py-20 overflow-hidden">

            <div className="absolute inset-0 z-0">
                {/* Background decoration removed for seamless flow */}
            </div>

            <div className="container mx-auto px-6 relative z-10 h-full flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
                        <span className="text-neon-purple">#</span> TECH_STACK
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        My arsenal of digital tools and technologies.
                    </p>
                </motion.div>

                {/* 3D Skill Cloud */}
                <div className="w-full h-[600px] cursor-grab active:cursor-grabbing">
                    <Canvas camera={{ position: [0, 0, 30], fov: 50 }} dpr={[1, 2]}>
                        <fog attach="fog" args={['#050505', 15, 35]} />
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
                        <Scene />
                        {/* Add some stars for depth */}
                        {/* <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} /> */}
                    </Canvas>
                </div>

                {/* Fallback / Mobile-friendly Grid (Visible for now for clarity) */}
                <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl text-center md:hidden">
                    {skills.map((skill, i) => (
                        <div key={i} className="p-2 border border-white/10 rounded bg-white/5 text-sm text-gray-300">
                            {skill}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
