import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
    {
        id: 1,
        title: "Neon Nexus",
        category: "Full Stack / AI",
        description: "A cyberpunk-themed AI dashboard with real-time data visualization and voice commands.",
        tech: ["React", "Three.js", "Python", "TensorFlow"],
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600",
        links: { live: "#", github: "#" }
    },
    {
        id: 2,
        title: "Orbital Finance",
        category: "Fintech / Web3",
        description: "Decentralized exchange aggregator with 3D visualization of liquidity pools.",
        tech: ["Next.js", "Solidity", "Ethers.js", "WebGL"],
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=600",
        links: { live: "#", github: "#" }
    },
    {
        id: 3,
        title: "Echo Reality",
        category: "Spatial Computing",
        description: "Browser-based AR experience for visualization of architectural blueprints.",
        tech: ["React Three Fiber", "WebXR", "Zustand"],
        image: "https://images.unsplash.com/photo-1614728853911-ecfa51981cd0?auto=format&fit=crop&q=80&w=600",
        links: { live: "#", github: "#" }
    },
    {
        id: 4,
        title: "Cyber Social",
        category: "Social Media",
        description: "Next-gen social platform with holographic UI and privacy-first architecture.",
        tech: ["Vue", "Node.js", "GraphQL", "Socket.io"],
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
        links: { live: "#", github: "#" }
    }
];

const ProjectCard = ({ project }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative flex-none w-[85vw] md:w-[600px] h-[400px] rounded-2xl overflow-hidden cursor-pointer group perspective-1000"
        >
            {/* Background Image */}
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${project.image})` }}>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90" />

            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-z-20">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-neon-blue text-sm font-mono tracking-wider mb-2 block">
                        {project.category}
                    </span>
                    <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-neon-purple transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-gray-300 mb-6 line-clamp-2">
                        {project.description}
                    </p>

                    {/* Tech & Links */}
                    <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <div className="flex gap-2">
                            {project.tech.map((t, i) => (
                                <span key={i} className="text-xs px-2 py-1 border border-white/20 rounded-full bg-white/5 text-gray-300">
                                    {t}
                                </span>
                            ))}
                        </div>
                        <div className="flex gap-4">
                            <a href={project.links.github} className="text-white hover:text-neon-green text-xl transition-colors"><FaGithub /></a>
                            <a href={project.links.live} className="text-white hover:text-neon-blue text-xl transition-colors"><FaExternalLinkAlt /></a>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const containerRef = useRef(null);

    return (
        <section id="projects" className="min-h-screen py-20 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-1/4 -right-20 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 -left-20 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 mb-12">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-end gap-4"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                        SELECTED <br /> <span className="text-white">WORKS</span>
                    </h2>
                    <div className="h-px bg-white/20 flex-grow mb-4 ml-4" />
                    <span className="mb-4 text-neon-green font-mono">03 // P R O J E C T S</span>
                </motion.div>
            </div>

            {/* Horizontal Scroll Container */}
            <div
                ref={containerRef}
                className="flex gap-8 overflow-x-auto px-6 md:px-20 py-10 pb-20 snap-x snap-mandatory scrollbar-hide no-scrollbar"
                style={{ scrollBehavior: 'smooth' }}
            >
                {projects.map((project) => (
                    <div key={project.id} className="snap-center">
                        <ProjectCard project={project} />
                    </div>
                ))}

                {/* End Spacer */}
                <div className="w-10 flex-none" />
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-white/20" />
                <div className="w-2 h-2 rounded-full bg-white/20" />
            </div>


        </section>
    );
};

export default Projects;
