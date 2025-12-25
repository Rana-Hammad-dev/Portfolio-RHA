import React from 'react'
import './Style.css'
import { motion } from 'motion/react'
import { variant } from '../assets/animation/Variant'

const About = () => {
    return (
        <motion.div id='about' custom={{ x: 300, duration: .7 }} variants={variant} initial="starting" whileInView="ending" viewport={{ once: true }} className='about'>
            <h1>About</h1>
            <div className="paragraph">
                <p>I’m <b>Hammad</b>, a passionate Frontend developer currently mastering the MERN stack and turning ideas into interactive web experiences. I love building responsive, user-friendly interfaces that feel smooth and intuitive.</p>
                <p>Through personal projects like e-commerce apps, dashboards, and advanced to-do systems, I constantly challenge myself to solve UI problems, write clean code, and level up my skills.</p>
                <p>Driven by curiosity and continuous learning, I’m focused on creating projects that are not only functional but also visually engaging, leaving a lasting impression on users.</p>
            </div>
        </motion.div>
    )
}

export default About
