import React, { useRef } from 'react';
import './Style.css'
import { motion, scale } from 'motion/react'
import emailjs from '@emailjs/browser';

const Contact = () => {

    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm('service_hc7l6xg', 'template_l0lpxli', form.current, {
                publicKey: 'pQuFnv-WoXpSdUYTO',
            })
            .then(
                () => {
                    console.log('SUCCESS!');
                },
                (error) => {
                    console.log('FAILED...', error.text);
                },
            );
        alert("Email send successfully!");

        e.target.reset();
    };


    return (
        <div className='contact-section' id='contact'>
            <motion.form ref={form} onSubmit={sendEmail} initial={{ scale: 1.2 }} viewport={{ once: true }} whileInView={{ scale: 1, transition: { duration: .6, ease: "easeIn" } }}>
                <h1>Contact</h1>
                <div className="form-information">
                    <h2>Name</h2>
                    <input type="text" name="Name" required placeholder='Enter name' />
                    <h2>Email</h2>
                    <input type="Email" name="Email" required placeholder='Enter email' />
                    <h2>Message</h2>
                    <textarea name="Message" required placeholder='message'></textarea>
                </div>
                <button type='submit' value="Send" className='contactbtn'>Submit</button>
            </motion.form>
        </div>
    )
}

export default Contact
