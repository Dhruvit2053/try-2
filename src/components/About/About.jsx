import { useRef } from "react";
// eslint-disable-next-line no-unused-vars
// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const Profile3D = () => {
    const cardRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e) => {
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXVal = e.clientX - rect.left;
        const mouseYVal = e.clientY - rect.top;
        const xPct = mouseXVal / width - 0.5;
        const yPct = mouseYVal / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full max-w-sm aspect-[3/4] rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 shadow-2xl relative group"
        >
            <div
                style={{ transform: "translateZ(50px)" }}
                className="absolute inset-4 rounded-lg overflow-hidden border border-white/10"
            >
                {/* Placeholder for Profile Image */}
                <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                    <span className="text-6xl">👨‍💻</span>
                </div>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </div>

            <div
                style={{ transform: "translateZ(75px)" }}
                className="absolute bottom-8 left-8 right-8 text-left"
            >
                <h3 className="text-2xl font-bold text-white mb-1">Dhruvit Sarvaiya</h3>
                <p className="text-neon-blue font-mono text-sm">Full Stack Developer</p>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-xl bg-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>
        </motion.div>
    );
};

const About = () => {
    return (
        <section id="about" className="min-h-screen relative flex items-center py-20 overflow-hidden">

            {/* Background Elements */}
            <div className="absolute right-0 top-1/4 w-1/2 h-1/2 bg-neon-green/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">

                    {/* Visual Side (3D Card) */}
                    <div className="md:w-5/12 flex justify-center perspective-1000">
                        <Profile3D />
                    </div>

                    {/* Content Side */}
                    <div className="md:w-7/12 space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-4xl md:text-5xl font-bold text-white">
                                <span className="text-neon-blue">#</span> SYSTEM_BIO
                            </h2>
                            <div className="h-1 w-20 bg-neon-purple rounded-full"></div>
                        </div>

                        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                            <p>
                                <span className="text-neon-green font-mono">{`>`}</span> Hello! I'm a passionate MCA student with a drive for building
                                futuristic, high-performance web applications.
                            </p>
                            <p>
                                My journey involves decoding complex problems and rendering elegant solutions.
                                I specialize in the MERN stack but constantly push boundaries with 3D web technologies
                                like Three.js and WebGL.
                            </p>
                            <p>
                                Currently upgrading my neural network (brain) with advanced algorithms and
                                scalable architecture patterns.
                            </p>
                        </div>

                        {/* Stats / Tech Stack Preview */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
                            {[
                                { label: "Projects", value: "10+" },
                                { label: "Experience", value: "2 Yrs" },
                                { label: "Coffee", value: "∞" },
                                { label: "Code", value: "Clean" }
                            ].map((stat, i) => (
                                <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-lg text-center hover:bg-white/10 transition-colors">
                                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                                    <div className="text-xs text-gray-400 font-mono mt-1">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <button className="flex items-center gap-2 px-6 py-3 border border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black transition-all duration-300 rounded font-bold">
                                <span>DOWNLOAD RESUME</span>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
