import React, { useEffect } from "react";
import { motion } from "framer-motion";

const CosmicPortal = ({ onIntroComplete }) => {
    useEffect(() => {
        // Trigger callback after the animation duration (approx 2.5s)
        const timer = setTimeout(() => {
            onIntroComplete();
        }, 2500);

        return () => clearTimeout(timer);
    }, [onIntroComplete]);

    return (
        <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black z-50 override-full-screen"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.8, delay: 2, ease: "easeInOut" }}
            onAnimationComplete={() => onIntroComplete()}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: '#000',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}
        >
            {/* Background Starfield Effect */}
            <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at center, #1a1a2e 0%, #000000 100%)',
            }} />

            {/* Main Portal Ring */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.2, 1], opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                style={{
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    border: '2px solid rgba(0, 255, 213, 0.3)',
                    boxShadow: '0 0 50px rgba(0, 255, 213, 0.2), inset 0 0 30px rgba(0, 255, 213, 0.1)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {/* Rotating Inner Ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    style={{
                        position: 'absolute',
                        width: '260px',
                        height: '260px',
                        borderRadius: '50%',
                        borderTop: '2px solid #00ffd5',
                        borderRight: '2px solid transparent',
                        borderBottom: '2px solid transparent',
                        borderLeft: '2px solid transparent',
                        boxShadow: '0 0 20px #00ffd5'
                    }}
                />

                {/* Counter-Rotating Ring */}
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    style={{
                        position: 'absolute',
                        width: '220px',
                        height: '220px',
                        borderRadius: '50%',
                        border: '1px dashed rgba(255, 255, 255, 0.3)'
                    }}
                />

                {/* Center Core Pulse */}
                <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{
                        width: '100px',
                        height: '100px',
                        background: 'radial-gradient(circle, #00ffd5 0%, transparent 70%)',
                        borderRadius: '50%',
                        filter: 'blur(10px)'
                    }}
                />
            </motion.div>

            {/* Opening Text */}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                style={{
                    position: 'absolute',
                    bottom: '20%',
                    color: '#fff',
                    fontFamily: "'Inter', sans-serif",
                    letterSpacing: '4px',
                    textTransform: 'uppercase',
                    fontSize: '1.2rem',
                    textShadow: '0 0 10px rgba(0, 255, 213, 0.5)'
                }}
            >
                Initializing Core...
            </motion.h2>

        </motion.div>
    );
};

export default CosmicPortal;
