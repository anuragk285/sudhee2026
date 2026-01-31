import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section
            id="contact"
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
                style={{ textAlign: 'center' }}
            >
                <h2
                    className="glow-text"
                    style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        marginBottom: '3rem'
                    }}
                >
                    Contact Us
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '3rem',
                    maxWidth: '900px',
                    margin: '0 auto'
                }}>
                    <div className="floating-card">
                        <h3 style={{ color: 'var(--path-cyan)', marginBottom: '1.5rem' }}>VMedha Club</h3>
                        <p style={{ opacity: 0.8, marginBottom: '0.5rem' }}>Email: contact@vmedha.club</p>
                        <p style={{ opacity: 0.8 }}>Location: Engineering Block, CBIT</p>
                    </div>

                    <div className="floating-card">
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <input
                                type="text"
                                placeholder="Your Name"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(0, 242, 255, 0.2)',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(0, 242, 255, 0.2)',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                            <textarea
                                placeholder="Message"
                                rows="4"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(0, 242, 255, 0.2)',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    color: 'white',
                                    outline: 'none',
                                    resize: 'none'
                                }}
                            ></textarea>
                            <button type="button" className="btn-primary">Send Message</button>
                        </form>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
