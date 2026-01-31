import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const events = [
    {
        id: 1,
        name: 'Cipherville',
        description: 'A mystery-solving, logic-based challenge where participants uncover hidden digital clues.',
        align: 'right'
    },
    {
        id: 2,
        name: 'DSA Masters',
        description: 'A competitive event focused on Data Structures and Algorithms, testing problem-solving and efficiency.',
        align: 'left'
    },
    {
        id: 3,
        name: 'Ethitech Mania',
        description: 'An ethics-driven tech event exploring responsible innovation and technology impact.',
        align: 'right'
    }
];

const EventNode = ({ event, index }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: index * 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            style={{
                display: 'flex',
                justifyContent: event.align === 'right' ? 'flex-end' : 'flex-start',
                alignItems: 'center',
                width: '100%',
                margin: '150px 0',
                position: 'relative',
                zIndex: 10
            }}
        >
            <div
                style={{
                    width: 'clamp(280px, 45%, 450px)',
                    textAlign: event.align,
                    position: 'relative',
                    padding: '2.5rem',
                    background: 'rgba(26, 28, 61, 0.3)',
                    backdropFilter: 'blur(15px)',
                    borderRadius: '24px',
                    border: '1px solid rgba(0, 242, 255, 0.15)',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3), 0 0 20px rgba(0, 242, 255, 0.05)',
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'default'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                    e.currentTarget.style.borderColor = 'var(--highlight-teal)';
                    e.currentTarget.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.4), 0 0 30px rgba(0, 210, 200, 0.2)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.borderColor = 'rgba(0, 242, 255, 0.15)';
                    e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.3), 0 0 20px rgba(0, 242, 255, 0.05)';
                }}
            >
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <h3 style={{
                        color: 'var(--text-white)',
                        fontSize: '2rem',
                        marginBottom: '1rem',
                        fontWeight: '700',
                        letterSpacing: '1px'
                    }}>
                        {event.name}
                    </h3>
                    <p style={{
                        marginBottom: '2rem',
                        opacity: 0.7,
                        fontSize: '1.1rem',
                        lineHeight: '1.6',
                        fontWeight: '300'
                    }}>
                        {event.description}
                    </p>
                    <button
                        className="btn-primary"
                        onClick={() => navigate('/register')}
                        style={{
                            fontSize: '0.9rem',
                            padding: '0.8rem 2rem'
                        }}
                    >
                        Register Now
                    </button>
                </motion.div>
            </div>

            {/* Floating Anchor Node on Path */}
            <div
                style={{
                    position: 'absolute',
                    [event.align === 'right' ? 'left' : 'right']: '50%',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: 'var(--path-cyan)',
                    boxShadow: '0 0 20px var(--path-cyan), 0 0 40px var(--path-cyan)',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 5
                }}
            >
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '30px',
                    height: '30px',
                    border: '1px solid var(--path-cyan)',
                    borderRadius: '50%',
                    opacity: 0.3
                }} />
            </div>
        </motion.div>
    );
};

const EventsRoadmap = () => {
    return (
        <section
            id="events"
            style={{
                padding: '10rem 5%',
                position: 'relative',
                minHeight: '150vh'
            }}
        >
            <h2
                className="glow-text"
                style={{
                    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                    marginBottom: '5rem',
                    textAlign: 'center'
                }}
            >
                The Journey
            </h2>

            <div style={{ position: 'relative', maxWidth: '1000px', margin: '0 auto' }}>
                {/* SVG Path */}
                <svg
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '100%',
                        height: '100%',
                        zIndex: 1,
                        pointerEvents: 'none',
                        overflow: 'visible'
                    }}
                    viewBox="0 0 400 1200"
                    preserveAspectRatio="none"
                >
                    {/* Base Path (Glow) */}
                    <motion.path
                        d="M 200 0 
               Q 400 200 200 400 
               Q 0 600 200 800 
               Q 400 1000 200 1200"
                        fill="none"
                        stroke="var(--path-cyan)"
                        strokeWidth="8"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.2 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        style={{
                            filter: 'blur(8px)'
                        }}
                    />

                    {/* Main Path */}
                    <motion.path
                        d="M 200 0 
               Q 400 200 200 400 
               Q 0 600 200 800 
               Q 400 1000 200 1200"
                        fill="none"
                        stroke="var(--path-cyan)"
                        strokeWidth="4"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.5 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        style={{
                            filter: 'drop-shadow(0 0 5px var(--path-cyan))'
                        }}
                    />

                    {/* Animated Energy Flow */}
                    <motion.path
                        d="M 200 0 
               Q 400 200 200 400 
               Q 0 600 200 800 
               Q 400 1000 200 1200"
                        fill="none"
                        stroke="var(--text-white)"
                        strokeWidth="3"
                        strokeDasharray="50 150"
                        initial={{ pathLength: 0, opacity: 0, pathOffset: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.8 }}
                        animate={{
                            pathOffset: [0, -1]
                        }}
                        transition={{
                            pathLength: { duration: 2 },
                            pathOffset: { duration: 4, repeat: Infinity, ease: "linear" },
                            opacity: { duration: 1 }
                        }}
                        style={{
                            filter: 'drop-shadow(0 0 10px var(--path-cyan))'
                        }}
                    />
                </svg>

                {events.map((event, index) => (
                    <EventNode key={event.id} event={event} index={index} />
                ))}
            </div>
        </section>
    );
};

export default EventsRoadmap;
