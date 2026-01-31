import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section
            id="about"
            style={{
                padding: '10rem 5%',
                position: 'relative',
                zIndex: 1,
                maxWidth: '1200px',
                margin: '0 auto'
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <h2
                    className="glow-text"
                    style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        marginBottom: '3rem',
                        textAlign: 'center'
                    }}
                >
                    About Vive-Le-Tech
                </h2>

                <div className="floating-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: 'rgba(230, 233, 255, 0.9)' }}>
                        Vive-Le-Tech is a premier tech fest conducted by <span style={{ color: 'var(--path-cyan)', fontWeight: 'bold' }}>VMedha Club</span>.
                        It is a platform where innovation meets execution, bringing together the brightest minds to explore the
                        limitless possibilities of technology.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                        {['Innovation', 'Logic', 'Ethics', 'Technology'].map((item, i) => (
                            <motion.div
                                key={item}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                style={{
                                    padding: '1.5rem',
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    borderRadius: '12px',
                                    textAlign: 'center',
                                    border: '1px solid rgba(0, 242, 255, 0.1)'
                                }}
                            >
                                <div style={{ color: 'var(--highlight-teal)', fontWeight: 'bold', fontSize: '1.1rem' }}>
                                    {item}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
