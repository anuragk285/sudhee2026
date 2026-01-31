import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import EventsRoadmap from '../components/EventsRoadmap';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <About />
            <EventsRoadmap />
            <Contact />
        </div>
    );
};

export default Home;
