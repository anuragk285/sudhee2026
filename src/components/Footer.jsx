import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '4rem 5% 2rem',
            backgroundColor: 'var(--bg-midnight)',
            position: 'relative',
            zIndex: 10
        }}>
            <div style={{
                width: '100%',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, var(--path-cyan), transparent)',
                marginBottom: '2rem',
                opacity: 0.3
            }}></div>
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                gap: '1rem',
                color: 'var(--text-white)',
                opacity: 0.6,
                fontSize: '0.9rem'
            }}>
                <p>&copy; {new Date().getFullYear()} Vive-Le-Tech | VMedha Club</p>
            </div>
        </footer>
    );
};

export default Footer;
