import React from 'react'
import './About.css'
import Card from '../Card/Card'
import HTML from "../../assets/HTML.png"
import BOOTSTRAP from "../../assets/bootstrap.png"
import REACT from "../../assets/Reactjs.png"
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'

function About() {
  useGSAP(() => {
    gsap.from(".circle", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".circle",
        scroll: "body",
        scrub: 2,

        start: "top 60%",
        end: "top 30%",

      }
    })
    gsap.from(".line", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".line",
        scroll: "body",
        scrub: 2,

        start: "top 60%",
        end: "top 30%"

      }
    })
    gsap.from(".aboutdetails h1", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails h1",
        scroll: "body",
        scrub: 2,

        start: "top 60%",
        end: "top 30%"

      }

    })
    gsap.from(".aboutdetails ul", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails ul",
        scroll: "body",
        scrub: 2,

        start: "top 60%",
        end: "top 30%"

      }

    })
    gsap.from(".rightabout", {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rightabout",
        scroll: "body",
        scrub: 2,

        start: "top 60%",
        end: "top 30%"

      }

    })
  })
  return (
    <div id='about'>
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li>
                <span>Name</span> : Limesh Dewangan
              </li>
              <li>
                <span>Age</span> : 21 Years
              </li>
              <li>
                <span>Gender</span> : Male
              </li>
              <li>
                <span>Language</span> : English,Hindi
              </li>
            </ul>
          </div>
          <div className="education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>Degree</span> : B-Tech
              </li>
              <li>
                <span>Branch</span> : Computer Science Engineering
              </li>
              <li>
                <span>College</span> : Krishna Engineering College
              </li>
            </ul>
          </div>
          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>
                HTML 5
              </li>
              <li>
                CSS 3
              </li>
              <li>
                Javascript
              </li>
              <li>
                Bootstrap
              </li>
              <li>
                React js
              </li>


            </ul>
          </div>
        </div>
      </div>
      
      <div className="rightabout">
        <Card title="HTML CSS JS" image={HTML} />
        <Card title="BOOTSTRAP" image={BOOTSTRAP} />
        <Card title="REACT JS" image={REACT} />
      </div>

    </div>
  )
}

export default About
