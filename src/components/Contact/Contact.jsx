import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import { motion } from "framer-motion";

const Globe = (props) => {
    const ref = useRef();
    const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#00f3ff"
                    size={0.005}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const ContactForm = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-lg p-8 rounded-2xl bg-black/50 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden group"
        >
            {/* Holographic scanning line effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-50 -translate-y-full group-hover:animate-scan" />

            <h3 className="text-3xl font-bold text-white mb-6">
                <span className="text-neon-green">INITIALIZE</span>_LINK
            </h3>

            <form className="space-y-6">
                <div className="group/input">
                    <label className="block text-xs font-mono text-gray-400 mb-1 ml-1 group-focus-within/input:text-neon-blue transition-colors">
                        // IDENTITY
                    </label>
                    <input
                        type="text"
                        placeholder="NAME"
                        className="w-full bg-white/5 border border-white/10 rounded p-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue focus:shadow-[0_0_10px_rgba(0,243,255,0.2)] transition-all"
                    />
                </div>

                <div className="group/input">
                    <label className="block text-xs font-mono text-gray-400 mb-1 ml-1 group-focus-within/input:text-neon-blue transition-colors">
                        // FREQUENCY
                    </label>
                    <input
                        type="email"
                        placeholder="EMAIL@DOMAIN.COM"
                        className="w-full bg-white/5 border border-white/10 rounded p-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue focus:shadow-[0_0_10px_rgba(0,243,255,0.2)] transition-all"
                    />
                </div>

                <div className="group/input">
                    <label className="block text-xs font-mono text-gray-400 mb-1 ml-1 group-focus-within/input:text-neon-blue transition-colors">
                        // TRANSMISSION
                    </label>
                    <textarea
                        rows="4"
                        placeholder="MESSAGE_CONTENT..."
                        className="w-full bg-white/5 border border-white/10 rounded p-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue focus:shadow-[0_0_10px_rgba(0,243,255,0.2)] transition-all resize-none"
                    ></textarea>
                </div>

                <button
                    type="button"
                    className="w-full py-4 bg-neon-blue/10 border border-neon-blue text-neon-blue font-bold tracking-widest hover:bg-neon-blue hover:text-black transition-all duration-300 uppercase relative overflow-hidden"
                >
                    &lt; SEND_DATA /&gt;
                </button>
            </form>
        </motion.div>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="min-h-screen relative flex items-center justify-center overflow-hidden py-20">

            {/* Background Map / Globe */}
            <div className="absolute inset-0 z-0 opacity-40">
                <Canvas camera={{ position: [0, 0, 1] }}>
                    <Globe />
                </Canvas>
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">
                        GLOBAL <br /> CONNECT
                    </h2>
                    <p className="text-gray-400 text-lg max-w-md border-l-2 border-neon-purple pl-4">
                        Ready to collaborate on the next digital frontier? Initiate communication channel below.
                    </p>

                    <div className="flex flex-col gap-4 font-mono text-sm text-gray-500 mt-12">
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
                            STATUS: ONLINE / ACCEPTING_PROJECTS
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-neon-blue rounded-full"></span>
                            LOCATION: INDIA, EARTH
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <div className="flex justify-center md:justify-end">
                    <ContactForm />
                </div>
            </div>

            <style jsx>{`
                @keyframes scan {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(500%); }
                }
                .group:hover .animate-scan {
                    animation: scan 2s linear infinite;
                }
            `}</style>
        </section>
    );
};

export default Contact;
