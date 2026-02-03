import { useEffect, useState } from "react";

import { AnimatePresence } from "framer-motion";
import Navbar from "../UI/Navbar";
import CustomCursor from "../UI/CustomCursor";
import PageLoader from "../UI/PageLoader";
import BackgroundCanvas from "../UI/BackgroundCanvas";

const Layout = ({ children }) => {
    const [loading, setLoading] = useState(true);

    // Lock scroll when loading
    useEffect(() => {
        if (loading) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [loading]);

    return (
        <div className="relative min-h-screen text-white bg-transparent selection:bg-neon-blue selection:text-black">

            <AnimatePresence mode="wait">
                {loading && <PageLoader onLoadingComplete={() => setLoading(false)} />}
            </AnimatePresence>

            {/* Global Components */}
            <CustomCursor />

            {!loading && (
                <>
                    <BackgroundCanvas />
                    <Navbar />

                    {/* Main Content Wrapper */}
                    <div className="relative z-10">
                        {children}
                    </div>
                </>
            )}
        </div>
    );
};

export default Layout;
