import React from 'react'
import './App.css'
import Hero from './component/Hero'
import About from './component/About'
import Skill from './component/Skill'
import Project from './component/Project'
import Contact from './component/Contact'
import Footer from './component/Footer'
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import { FaCode } from "react-icons/fa";
import { FaCog } from "react-icons/fa";
import { FaLaptopCode } from "react-icons/fa";
import { LuSparkles } from "react-icons/lu";

const App = () => {
  return (

    <div className='mainContainer'>
      <div className="icons">
        <HiOutlineRocketLaunch size={50} className='icon' style={{ top: "19vh", left: "10vw", color: "red", opacity: "0.2", animation: "iconAnimate 3s linear 0s infinite alternate both" }} />
        <FaCode size={50} className='icon' style={{ top: "23vh", left: "80vw", color: "gray", opacity: "0.2", animation: "iconAnimate 3s linear 1s infinite alternate both" }} />
        <FaCog size={50} className='icon' style={{ top: "90vh", left: "15vw", color: "blue", opacity: "0.3", animation: "iconAnimate 3s linear 2s infinite alternate both" }} />
        <FaLaptopCode size={50} className='icon' style={{ top: "55vh", left: "80vw", color: "blueviolet", opacity: "0.3", animation: "iconAnimate 3s linear 2s infinite alternate both" }} />
        <LuSparkles size={50} className='icon' style={{ top: "115vh", left: "70vw", color: "orange", opacity: "0.3", animation: "iconAnimate 3s linear 2s infinite alternate both" }} />
      </div>
      <Hero />
      <About />
      <Skill />
      <Project />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
