import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/#about' },
        { name: 'Events', path: '/#events' },
        { name: 'Contact Us', path: '/#contact' },
    ];

    const handleNavClick = (e, path) => {
        if (path.startsWith('/#') && location.pathname === '/') {
            e.preventDefault();
            const id = path.substring(2);
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <header
            style={{
                position: 'fixed',
                top: 0,
                width: '100%',
                zIndex: 1000,
                padding: '1.5rem 5%',
                background: isScrolled ? 'rgba(8, 11, 31, 0.8)' : 'transparent',
                backdropFilter: isScrolled ? 'blur(10px)' : 'none',
                transition: 'all 0.3s ease',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: isScrolled ? '1px solid rgba(0, 242, 255, 0.1)' : 'none'
            }}
        >
            <Link to="/" style={{ textDecoration: 'none' }}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glow-text"
                    style={{
                        fontSize: '1.5rem',
                        fontWeight: '800',
                        color: 'var(--text-white)',
                        letterSpacing: '2px'
                    }}
                >
                    VIVE-LE-TECH
                </motion.div>
            </Link>

            <nav style={{ display: 'flex', gap: '2rem' }}>
                {navItems.map((item, index) => (
                    <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Link
                            to={item.path}
                            onClick={(e) => handleNavClick(e, item.path)}
                            style={{
                                color: 'var(--text-white)',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '500',
                                position: 'relative',
                                transition: 'color 0.3s ease'
                            }}
                            onMouseEnter={(e) => (e.target.style.color = 'var(--highlight-teal)')}
                            onMouseLeave={(e) => (e.target.style.color = 'var(--text-white)')}
                        >
                            {item.name}
                            <motion.div
                                className="hover-underline"
                                style={{
                                    position: 'absolute',
                                    bottom: '-5px',
                                    left: 0,
                                    width: '0%',
                                    height: '2px',
                                    background: 'var(--path-cyan)',
                                    borderRadius: '2px'
                                }}
                                whileHover={{ width: '100%' }}
                            />
                        </Link>
                    </motion.div>
                ))}
            </nav>
        </header>
    );
};

export default Header;
