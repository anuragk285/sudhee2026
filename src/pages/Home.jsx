import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import EventsRoadmap from '../components/EventsRoadmap';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <About />
            <EventsRoadmap />
        </div>
    );
};

export default Home;
