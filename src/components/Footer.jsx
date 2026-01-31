import React from 'react';
import { Instagram, Linkedin, Globe, MapPin, Mail, Phone } from 'lucide-react';
import logo from '../assets/vmedha_logo.png';

const Footer = () => {
    const footerStats = [
        { icon: <Instagram size={24} />, link: "#", label: "Instagram" },
        { icon: <Linkedin size={24} />, link: "#", label: "LinkedIn" },
        { icon: <Globe size={24} />, link: "#", label: "Website" }
    ];

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "#about" },
        { name: "Events", path: "#events" }, // Journey
        { name: "Contact Us", path: "#" }
    ];

    return (
        <footer style={{
            position: 'relative',
            padding: '4rem 5% 2rem',
            background: 'transparent',
            overflow: 'hidden',
            marginTop: 'auto'
        }}>
            {/* Glassmorphism Background Layer */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(8, 11, 31, 0.2)', // Restored subtle opacity
                backdropFilter: 'blur(30px)',
                WebkitBackdropFilter: 'blur(30px)',
                borderTop: '1px solid rgba(0, 242, 255, 0.1)',
                boxShadow: '0 -10px 40px rgba(0, 0, 0, 0.2)',
                zIndex: 1
            }}></div>

            <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '3rem',
                    marginBottom: '3rem'
                }}>
                    {/* Column 1: Branding */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                <img src={logo} alt="VMedha Logo" style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                                <h2 style={{
                                    fontSize: '2rem',
                                    fontWeight: '800',
                                    letterSpacing: '2px',
                                    background: 'linear-gradient(90deg, var(--text-white), var(--path-cyan))',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    margin: 0
                                }}>
                                    VMEDHA
                                </h2>
                            </div>
                            <p style={{ color: 'var(--text-white)', opacity: 0.8, lineHeight: '1.6' }}>
                                Fostering innovation and technical excellence at CBIT. Join us in exploring the frontiers of technology.
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {footerStats.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.link}
                                    style={{
                                        color: 'var(--text-white)',
                                        padding: '10px',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transition: 'all 0.3s ease',
                                        border: '1px solid rgba(255,255,255,0.1)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'var(--path-cyan)';
                                        e.currentTarget.style.color = 'var(--bg-midnight)';
                                        e.currentTarget.style.transform = 'translateY(-3px)';
                                        e.currentTarget.style.boxShadow = '0 0 15px var(--path-cyan)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                        e.currentTarget.style.color = 'var(--text-white)';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                    aria-label={item.label}
                                >
                                    {item.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <h3 style={{
                            fontSize: '1.2rem',
                            fontWeight: '600',
                            color: 'var(--path-cyan)',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            Quick Links
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.path}
                                        style={{
                                            color: 'var(--text-white)',
                                            textDecoration: 'none',
                                            opacity: 0.8,
                                            transition: 'all 0.3s ease',
                                            display: 'inline-block'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.color = 'var(--path-cyan)';
                                            e.currentTarget.style.transform = 'translateX(5px)';
                                            e.currentTarget.style.opacity = '1';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.color = 'var(--text-white)';
                                            e.currentTarget.style.transform = 'translateX(0)';
                                            e.currentTarget.style.opacity = '0.8';
                                        }}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Contact Us */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <h3 style={{
                            fontSize: '1.2rem',
                            fontWeight: '600',
                            color: 'var(--path-cyan)',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            Contact Us
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <MapPin size={20} style={{ color: 'var(--path-cyan)', flexShrink: 0, marginTop: '5px' }} />
                                <span style={{ color: 'var(--text-white)', opacity: 0.8, lineHeight: '1.6' }}>
                                    Chaitanya Bharathi Institute of Technology (CBIT), Hyderabad
                                </span>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <Mail size={20} style={{ color: 'var(--path-cyan)', flexShrink: 0 }} />
                                <a href="mailto:vemdhaofficial@gamil.com" style={{ color: 'var(--text-white)', opacity: 0.8, textDecoration: 'none', transition: 'color 0.3s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--path-cyan)'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-white)'}>
                                    vemdhaofficial@gamil.com
                                </a>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <Phone size={20} style={{ color: 'var(--path-cyan)', flexShrink: 0 }} />
                                <span style={{ color: 'var(--text-white)', opacity: 0.8 }}>
                                    +91 98765 43210
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider & Copyright */}
                <div style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    color: 'var(--text-white)',
                    opacity: 0.5,
                    fontSize: '0.9rem'
                }}>
                    <p>&copy; {new Date().getFullYear()} Vive-Le-Tech | VMedha Club. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
