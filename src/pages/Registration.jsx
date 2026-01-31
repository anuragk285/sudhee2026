import React from 'react';
import { motion } from 'framer-motion';

const Registration = () => {
    return (
        <div style={{
            minHeight: '100vh',
            padding: '120px 5% 5rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="floating-card"
                style={{ width: '100%', maxWidth: '600px' }}
            >
                <h2 className="glow-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>Event Registration</h2>

                <form style={{ display: 'grid', gap: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', opacity: 0.7 }}>Full Name</label>
                            <input
                                type="text"
                                className="reg-input"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(0, 242, 255, 0.2)',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', opacity: 0.7 }}>Email</label>
                            <input
                                type="email"
                                className="reg-input"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(0, 242, 255, 0.2)',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', opacity: 0.7 }}>Phone Number</label>
                            <input
                                type="tel"
                                className="reg-input"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(0, 242, 255, 0.2)',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', opacity: 0.7 }}>College Name</label>
                            <input
                                type="text"
                                className="reg-input"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(0, 242, 255, 0.2)',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.9rem', opacity: 0.7 }}>Select Event</label>
                        <select
                            style={{
                                background: 'rgba(8, 11, 31, 0.9)',
                                border: '1px solid rgba(0, 242, 255, 0.2)',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                color: 'white',
                                outline: 'none',
                                appearance: 'none'
                            }}
                        >
                            <option>Cipherville</option>
                            <option>DSA Masters</option>
                            <option>Ethitech Mania</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.9rem', opacity: 0.7 }}>Team Details (Optional)</label>
                        <textarea
                            rows="3"
                            placeholder="Team members if applicable..."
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
                    </div>

                    <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Submit Registration</button>
                </form>
            </motion.div>
        </div>
    );
};

export default Registration;
