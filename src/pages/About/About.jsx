import React from 'react';
import "./About.css";
import aboutImg from "../../assets/about-img.jpg";

const About = () => {
  return (
    <section className='about'>
      <div className='container'>
        <div className='section-title'>
          <h2>About</h2>
        </div>

        <div className='about-content grid'>
          <div className='about-img'>
            <img src = {aboutImg} alt = "" />
          </div>
          <div className='about-text'>
            <h2 className='about-title fs-26 ls-1'>About BookHub</h2>
            <p className='fs-17'>Book Finder is a smart and easy-to-use platform that helps you discover books from across the world. You can search by title, author, or subject and instantly explore a wide range of books with cover images, author details, and publishing information.</p>
            <p className='fs-17'>Designed with a modern and responsive layout, Book Finder works seamlessly on desktop, tablet, and mobile devices. Whether you are a student, researcher, or passionate reader, it’s the perfect place to find and explore your next great read.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
