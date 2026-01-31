import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section
            id="home"
            style={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative',
                padding: '0 5%',
                overflow: 'hidden'
            }}
        >
            <motion.div
                style={{
                    x: mousePos.x,
                    y: mousePos.y,
                    transition: 'transform 0.4s ease-out',
                    zIndex: 10
                }}
            >
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    style={{
                        fontSize: 'clamp(3.5rem, 12vw, 9rem)',
                        fontWeight: '800',
                        letterSpacing: '8px',
                        marginBottom: '0.5rem',
                        color: 'var(--text-white)',
                        textShadow: '0 0 30px rgba(0, 242, 255, 0.2)'
                    }}
                >
                    VIVE-LE-TECH
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    style={{
                        fontSize: 'clamp(1rem, 2.5vw, 1.8rem)',
                        color: 'var(--path-cyan)',
                        marginBottom: '4rem',
                        fontWeight: '300',
                        letterSpacing: '6px',
                        textTransform: 'uppercase',
                        opacity: 0.8
                    }}
                >
                    Long Live Tech
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.2 }}
                >
                    <button
                        className="btn-primary"
                        onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                    >
                        Explore the Journey
                    </button>
                </motion.div>
            </motion.div>

            {/* Subtle Floating Orbs for Depth */}
            {[...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{
                        duration: 8 + i * 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        position: 'absolute',
                        width: '300px',
                        height: '300px',
                        background: 'radial-gradient(circle, var(--depth-violet) 0%, transparent 70%)',
                        filter: 'blur(50px)',
                        zIndex: -1,
                        left: `${20 + i * 30}%`,
                        top: `${10 + i * 20}%`
                    }}
                />
            ))}
        </section>
    );
};

export default Hero;
