import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const PageLoader = ({ onLoadingComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        onLoadingComplete();
                    }, 500);
                    return 100;
                }
                return prev + Math.floor(Math.random() * 10) + 1;
            });
        }, 150);

        return () => clearInterval(interval);
    }, [onLoadingComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white overflow-hidden"
            exit={{ opacity: 0, transition: { duration: 1, ease: "easeInOut" } }}
        >
            <div className="relative w-64 text-center">
                <motion.p
                    className="text-neon-green font-mono text-sm tracking-widest mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    INITIALIZING SYSTEM...
                </motion.p>

                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-neon-blue shadow-[0_0_10px_#00f3ff]"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                </div>

                <div className="flex justify-between mt-2 font-mono text-xs text-gray-500">
                    <span>{Math.min(progress, 100)}%</span>
                    <span>LOADED</span>
                </div>
            </div>

            {/* Cinematic curtain effect for exit */}
            <motion.div
                className="absolute inset-0 bg-black pointer-events-none"
                initial={{ scaleY: 0 }}
                exit={{ scaleY: 0 }}
            />
        </motion.div>
    );
};

export default PageLoader;
