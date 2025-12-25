import React, { useEffect, useState } from "react";
import "./Style.css";
import { AiOutlineMenu } from "react-icons/ai";
import { motion } from "motion/react"
import { Link } from "react-scroll";

const Navbar = () => {
    const [show, setShow] = useState(true);
    const [lastY, setLastY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentY = window.scrollY;
            if (currentY > lastY) setShow(false);
            else setShow(true);
            setLastY(currentY);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastY]);


    const [menu, setmenu] = useState(false)
    function handleMenu() {
        setmenu(!menu)
    }

    return (
        <motion.div initial={{ opacity: 0, transform: "translateY(-100px)" }} animate={{ opacity: 1, transform: "translateY(0px)" }} transition={{ ease: "easeIn", duration: .3 }} className={`navbar ${show ? "show" : "hhide"}`}>
            <h1>RHA</h1>
            <div className="hide">
                <div className={`element ${menu ? "active" : "  "}`}>
                    <Link to="home" smooth={true} duration={500} offset={-80}><p>Home</p></Link>
                    <Link to="about" smooth={true} duration={500} offset={-100}><p>About</p></Link>
                    <Link to="skills" smooth={true} duration={500} offset={-250}> <p>Skills</p></Link>
                    <Link to="projects" smooth={true} duration={500} offset={-250}><p>Projects</p></Link>
                </div>
            </div>

            <Link to="contact" smooth={true} duration={500} offset={-80}><button className={menu ? "active" : ""}>Contact</button></Link>
            <AiOutlineMenu size={25} className="menu" onClick={handleMenu} />
        </motion.div>
    );
};

export default Navbar;
