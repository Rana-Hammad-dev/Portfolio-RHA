import React from 'react'
import img from "../assets/Image/charger.pdf"
import './Style.css'
import { motion } from 'motion/react'

const Project = () => {
    return (<>
        <h1 className='project-header'>Project Section</h1>
        <div className='project-section' id='projects'>
            <motion.div onClick={() => window.open(
                "https://ecommence-app.vercel.app/",
                "_blank"
            )} className="projectCard" initial={{ x: 150 }} viewport={{ once: true }} whileInView={{ opacity: 1, x: 0, transition: { ease: "easeIn", duration: .5 } }}>
                <img src="/Images/project1.png" alt="image" />
                <div className="information">
                    <h2>E-commerce</h2>
                    <p>Full-featured e-commerce application with dynamic products, cart functionality, and optimized user flow.</p>
                </div>
            </motion.div>
            <motion.div className="projectCard" onClick={() => window.open(
                "https://dashboard-murex-sigma-60.vercel.app/",
                "_blank"
            )} initial={{ x: 200 }} viewport={{ once: true }} whileInView={{ opacity: 1, x: 0, transition: { ease: "easeIn", duration: .5 } }}>
                <img src="/Images/project2.png" alt="image" />
                <div className="information">
                    <h2>Dashborad</h2>
                    <p>Modern analytics dashboard showcasing data visualization and responsive for real-world applications</p>
                </div>
            </motion.div>
            <motion.div className="projectCard" onClick={() => window.open(
                "https://advanced-to-do-list-eight.vercel.app/",
                "_blank"
            )} initial={{ x: 250 }} viewport={{ once: true }} whileInView={{ opacity: 1, x: 0, transition: { ease: "easeIn", duration: .5 } }}>
                <img src="/Images/project3.png" alt="image" />
                <div className="information">
                    <h2>Advanced To-Do List</h2>
                    <p>Feature-rich to-do app designed for efficient task management with a modern and intuitive interface.</p>
                </div>
            </motion.div>
        </div >
    </>)
}

export default Project
