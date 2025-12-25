import React from 'react'
import './Style.css'
import { FaGithub } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-scroll";

const Footer = () => {
    return (
        <div className='footer-section'>
            <div className='footer-boxs'>
                <div className="contact-footer">
                    <h2>Contact:</h2>
                    <div className="social-handle">
                        <FaGithub size={25} color='black' className='media-handle' onClick={() => window.open("https://github.com/Rana-Hammad-dev", "_blank")} />
                        <ImLinkedin size={25} color='#0C67C2' className='media-handle' onClick={() => window.open("https://www.linkedin.com/in/rana-hammad-ali-68651a333/", "_blank")} />
                        <FaWhatsapp size={25} color='green' className='media-handle' />
                    </div>
                    <h3>Email:<a>ranahammad.hmd@gmail.com</a></h3>
                    <p>Location: Lahore, Pakistan</p>
                </div>
                <div className="map">
                    <h2>Site Map</h2>
                    <div>
                        <Link to="home" smooth={true} duration={500} offset={-80}><p>Home</p></Link>
                        <Link to="about" smooth={true} duration={500} offset={-100}><p>About</p></Link>
                        <Link to="skills" smooth={true} duration={500} offset={-250}> <p>Skills</p></Link>
                        <Link to="projects" smooth={true} duration={500} offset={-250}><p>Projects</p></Link>
                        <Link to="projects" smooth={true} duration={500} offset={-250}> <p>Contact</p></Link>
                    </div>
                </div>
            </div>
            <p id='para'>© {new Date().getFullYear()} Hammad — Built with passion and code.</p>
        </div>
    )
}

export default Footer
