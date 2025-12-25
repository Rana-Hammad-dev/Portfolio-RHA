import React from 'react'
import './Style.css'
import { motion } from "motion/react"

const Skill = () => {
    return (<>
        <h1 className='skill'>Skill Section</h1>
        <div className='skill-section' id='skills'>
            <motion.div className="frontend hover" initial={{ x: 150 }} viewport={{ once: true }} whileInView={{ opacity: 1, x: 0, transition: { ease: "easeIn", duration: .5 } }}>
                <h2>Front End</h2>
                <ul><li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript</li>
                    <li><span>REACT</span></li>
                </ul>
            </motion.div>
            <motion.div className="backend hover" initial={{ x: 150 }} viewport={{ once: true }} whileInView={{ opacity: 1, x: 0, transition: { ease: "easeIn", duration: .5 } }}>
                <h2>BackEnd</h2>
                <ul>
                    <li>NodeJS</li>
                    <li>Express</li>
                </ul>
                <h2>DataBase</h2>
                <ul><li>MongoBD</li></ul>
            </motion.div>
            <motion.div className="tools hover" initial={{ x: 150 }} viewport={{ once: true }} whileInView={{ opacity: 1, x: 0, transition: { ease: "easeIn", duration: .5 } }}>
                <h2>Tools</h2>
                <ul>
                    <li>Git & GitHub</li>
                    <li>Vercel</li>
                    <li>AWS</li>
                </ul>
            </motion.div>
        </div>
    </>)
}

export default Skill
