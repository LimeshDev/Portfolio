import React from 'react'
import Card from '../Card/Card'
import AIRLINE from "../../assets/Airlines.png"
import AMAZON from "../../assets/Amazon.png"
import CODE from '../../assets/chat.png'
import BUSINESS from '../../assets/Business.png'
import HEALTH from '../../assets/Healthcare.png'
import TODO from '../../assets/Todo.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import './Project.css'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
function Project() {

useGSAP(()=>{
  gsap.from("#para",{
    y:100,
    duration:1,
    opacity:0,
    stagger:1,
    scrollTrigger:{
      trigger:"#para",
      scroll:"body",
      scrub:2,
   
      start:"top 80%",
      end:"top 30%",

    }
  })
  gsap.from(".slider",{
    y:100,
    duration:1,
    opacity:0,
    stagger:1,
    scrollTrigger:{
      trigger:".slider",
      scroll:"body",
      scrub:2,
   
      start:"top 80%",
      end:"top 30%",

    }
  })
   
})
  return (
    <div id='projects'>
        <h1>My Project</h1>
        <div className='slider'>
         <a  href="https://airlines-project-kmtl-6fllyk0pk-limesh-kumar-dewangans-projects.vercel.app/"><Card className="title" title="Airline Project" image={AIRLINE}/></a>
            <a href="https://foolishdeveloper.com/wp-content/uploads/2024/05/thumbnail-5.png"><Card className="title"  title="Amazon Clone" image={AMAZON}/></a>
            <Card title="Code Reviewer " image={CODE}/>
            <a href="https://healthcare-git-main-limesh-kumar-dewangans-projects.vercel.app/"><Card className="title" title="Health Care " image={HEALTH}/></a>
             <a href="https://limeshdev.github.io/Stocker/"><Card className="title" title="Stocker-Business " image={BUSINESS}/></a>
             <a href="https://todo-list-anfc.vercel.app/"><Card className="Todo-List" title="Todo-List" image={TODO}/></a>

        </div>

      
    </div>
  )
}

export default Project
