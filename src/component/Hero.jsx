import React from 'react'
import './Style.css'
import Navbar from './Navbar'
import { animate, motion, scale } from 'motion/react'
import { variant } from '../assets/animation/Variant'
import { Link } from "react-scroll";

const Hero = () => {

    return (
        <div className='hero-section' id='home'>
            <Navbar />
            <div className="hero">
                <motion.div custom={{ x: 300, y: 0, duration: .3 }} variants={variant} initial="starting" animate="ending" transition="transition" whileHover={{ scale: 1.05 }} className="header">
                    <h1 id='special-header'>Full <span>Stack-Web</span></h1>
                    <h1>Developer</h1>
                </motion.div>
                <div className="btn">
                    <Link to="contact" smooth={true} duration={500} offset={-80}> <motion.button custom={{ x: 0, y: 200, duration: .4 }} variants={variant} initial="starting" animate="ending" whileHover={{ scale: 1.1 }}>Contact</motion.button></Link>
                    <a href="/CV/resume.pdf" download target="_blank" rel="noopener noreferrer"><motion.button custom={{ x: 0, y: 200, duration: .6 }} variants={variant} initial="starting" animate="ending" whileHover={{ scale: 1.1 }} style={{ backgroundColor: "white", color: "#555" }}>Download Resume</motion.button></a>
                </div>
            </div>
        </div>
    );
}

export default Hero
